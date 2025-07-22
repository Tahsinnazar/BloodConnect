import { users, bloodRequests, donations, type User, type InsertUser, type BloodRequest, type InsertBloodRequest, type Donation, type InsertDonation } from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, ilike } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, updates: Partial<User>): Promise<User | undefined>;
  
  // Blood request operations
  getBloodRequests(): Promise<BloodRequest[]>;
  getBloodRequest(id: number): Promise<BloodRequest | undefined>;
  createBloodRequest(request: InsertBloodRequest): Promise<BloodRequest>;
  updateBloodRequest(id: number, updates: Partial<BloodRequest>): Promise<BloodRequest | undefined>;
  getRequestsByBloodType(bloodType: string): Promise<BloodRequest[]>;
  getRequestsByUrgency(urgency: string): Promise<BloodRequest[]>;
  
  // Donation operations
  getDonations(): Promise<Donation[]>;
  getDonationsByDonor(donorId: number): Promise<Donation[]>;
  createDonation(donation: InsertDonation): Promise<Donation>;
  
  // Matching operations
  findCompatibleDonors(bloodType: string, location: string): Promise<User[]>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async updateUser(id: number, updates: Partial<User>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set(updates)
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  // Blood request operations
  async getBloodRequests(): Promise<BloodRequest[]> {
    return await db
      .select()
      .from(bloodRequests)
      .orderBy(desc(bloodRequests.createdAt));
  }

  async getBloodRequest(id: number): Promise<BloodRequest | undefined> {
    const [request] = await db.select().from(bloodRequests).where(eq(bloodRequests.id, id));
    return request || undefined;
  }

  async createBloodRequest(insertRequest: InsertBloodRequest): Promise<BloodRequest> {
    const [request] = await db
      .insert(bloodRequests)
      .values(insertRequest)
      .returning();
    return request;
  }

  async updateBloodRequest(id: number, updates: Partial<BloodRequest>): Promise<BloodRequest | undefined> {
    const [request] = await db
      .update(bloodRequests)
      .set(updates)
      .where(eq(bloodRequests.id, id))
      .returning();
    return request || undefined;
  }

  async getRequestsByBloodType(bloodType: string): Promise<BloodRequest[]> {
    return await db
      .select()
      .from(bloodRequests)
      .where(and(eq(bloodRequests.bloodType, bloodType), eq(bloodRequests.status, 'active')));
  }

  async getRequestsByUrgency(urgency: string): Promise<BloodRequest[]> {
    return await db
      .select()
      .from(bloodRequests)
      .where(and(eq(bloodRequests.urgency, urgency), eq(bloodRequests.status, 'active')));
  }

  // Donation operations
  async getDonations(): Promise<Donation[]> {
    return await db
      .select()
      .from(donations)
      .orderBy(desc(donations.createdAt));
  }

  async getDonationsByDonor(donorId: number): Promise<Donation[]> {
    return await db
      .select()
      .from(donations)
      .where(eq(donations.donorId, donorId))
      .orderBy(desc(donations.donationDate));
  }

  async createDonation(insertDonation: InsertDonation): Promise<Donation> {
    const [donation] = await db
      .insert(donations)
      .values(insertDonation)
      .returning();
    return donation;
  }

  // Matching operations
  async findCompatibleDonors(bloodType: string, location: string): Promise<User[]> {
    const compatibilityMap: { [key: string]: string[] } = {
      'A+': ['A+', 'A-', 'O+', 'O-'],
      'A-': ['A-', 'O-'],
      'B+': ['B+', 'B-', 'O+', 'O-'],
      'B-': ['B-', 'O-'],
      'AB+': ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
      'AB-': ['A-', 'B-', 'AB-', 'O-'],
      'O+': ['O+', 'O-'],
      'O-': ['O-']
    };

    const compatibleBloodTypes = compatibilityMap[bloodType] || [];
    
    return await db
      .select()
      .from(users)
      .where(
        and(
          eq(users.isDonor, true),
          eq(users.isAvailable, true),
          ilike(users.location, `%${location}%`)
        )
      );
  }
}

export const storage = new DatabaseStorage();
