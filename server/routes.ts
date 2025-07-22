import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertBloodRequestSchema, insertDonationSchema } from "@shared/schema";
import bcrypt from "bcrypt";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(userData.email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists with this email" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      
      const user = await storage.createUser({
        ...userData,
        password: hashedPassword
      });

      // Remove password from response
      const { password, ...userResponse } = user;
      res.status(201).json(userResponse);
    } catch (error) {
      console.error("Registration error:", error);
      res.status(400).json({ message: "Invalid user data" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Remove password from response
      const { password: _, ...userResponse } = user;
      res.json(userResponse);
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Blood request routes
  app.get("/api/blood-requests", async (req, res) => {
    try {
      const requests = await storage.getBloodRequests();
      res.json(requests);
    } catch (error) {
      console.error("Error fetching blood requests:", error);
      res.status(500).json({ message: "Failed to fetch blood requests" });
    }
  });

  app.post("/api/blood-requests", async (req, res) => {
    try {
      const requestData = insertBloodRequestSchema.parse(req.body);
      const request = await storage.createBloodRequest(requestData);
      res.status(201).json(request);
    } catch (error) {
      console.error("Error creating blood request:", error);
      res.status(400).json({ message: "Invalid request data" });
    }
  });

  app.get("/api/blood-requests/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const request = await storage.getBloodRequest(id);
      
      if (!request) {
        return res.status(404).json({ message: "Blood request not found" });
      }
      
      res.json(request);
    } catch (error) {
      console.error("Error fetching blood request:", error);
      res.status(500).json({ message: "Failed to fetch blood request" });
    }
  });

  app.patch("/api/blood-requests/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updates = req.body;
      
      const updatedRequest = await storage.updateBloodRequest(id, updates);
      if (!updatedRequest) {
        return res.status(404).json({ message: "Blood request not found" });
      }
      
      res.json(updatedRequest);
    } catch (error) {
      console.error("Error updating blood request:", error);
      res.status(500).json({ message: "Failed to update blood request" });
    }
  });

  // Donor matching routes
  app.get("/api/donors/compatible", async (req, res) => {
    try {
      const { bloodType, location } = req.query;
      
      if (!bloodType || !location) {
        return res.status(400).json({ message: "Blood type and location are required" });
      }
      
      const donors = await storage.findCompatibleDonors(bloodType as string, location as string);
      
      // Remove sensitive information
      const safeDonors = donors.map(({ password, ...donor }) => donor);
      res.json(safeDonors);
    } catch (error) {
      console.error("Error finding compatible donors:", error);
      res.status(500).json({ message: "Failed to find compatible donors" });
    }
  });

  // Donation routes
  app.get("/api/donations", async (req, res) => {
    try {
      const { donorId } = req.query;
      
      let donations;
      if (donorId) {
        donations = await storage.getDonationsByDonor(parseInt(donorId as string));
      } else {
        donations = await storage.getDonations();
      }
      
      res.json(donations);
    } catch (error) {
      console.error("Error fetching donations:", error);
      res.status(500).json({ message: "Failed to fetch donations" });
    }
  });

  app.post("/api/donations", async (req, res) => {
    try {
      const donationData = insertDonationSchema.parse(req.body);
      const donation = await storage.createDonation(donationData);
      res.status(201).json(donation);
    } catch (error) {
      console.error("Error creating donation:", error);
      res.status(400).json({ message: "Invalid donation data" });
    }
  });

  // User routes
  app.get("/api/users/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const user = await storage.getUser(id);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      // Remove password from response
      const { password, ...userResponse } = user;
      res.json(userResponse);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  app.patch("/api/users/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updates = req.body;
      
      const updatedUser = await storage.updateUser(id, updates);
      if (!updatedUser) {
        return res.status(404).json({ message: "User not found" });
      }
      
      // Remove password from response
      const { password, ...userResponse } = updatedUser;
      res.json(userResponse);
    } catch (error) {
      console.error("Error updating user:", error);
      res.status(500).json({ message: "Failed to update user" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
