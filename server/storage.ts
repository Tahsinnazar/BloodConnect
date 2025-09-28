import { users, bloodRequests, donations, type User, type InsertUser, type BloodRequest, type InsertBloodRequest, type Donation, type InsertDonation } from "@shared/schema";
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

class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: number): Promise<User | undefined> {
    const { db } = await import("./db");
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const { db } = await import("./db");
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const { db } = await import("./db");
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async updateUser(id: number, updates: Partial<User>): Promise<User | undefined> {
    const { db } = await import("./db");
    const [user] = await db
      .update(users)
      .set(updates)
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  // Blood request operations
  async getBloodRequests(): Promise<BloodRequest[]> {
    const { db } = await import("./db");
    return await db
      .select()
      .from(bloodRequests)
      .orderBy(desc(bloodRequests.createdAt));
  }

  async getBloodRequest(id: number): Promise<BloodRequest | undefined> {
    const { db } = await import("./db");
    const [request] = await db.select().from(bloodRequests).where(eq(bloodRequests.id, id));
    return request || undefined;
  }

  async createBloodRequest(insertRequest: InsertBloodRequest): Promise<BloodRequest> {
    const { db } = await import("./db");
    const [request] = await db
      .insert(bloodRequests)
      .values(insertRequest)
      .returning();
    return request;
  }

  async updateBloodRequest(id: number, updates: Partial<BloodRequest>): Promise<BloodRequest | undefined> {
    const { db } = await import("./db");
    const [request] = await db
      .update(bloodRequests)
      .set(updates)
      .where(eq(bloodRequests.id, id))
      .returning();
    return request || undefined;
  }

  async getRequestsByBloodType(bloodType: string): Promise<BloodRequest[]> {
    const { db } = await import("./db");
    return await db
      .select()
      .from(bloodRequests)
      .where(and(eq(bloodRequests.bloodType, bloodType), eq(bloodRequests.status, 'active')));
  }

  async getRequestsByUrgency(urgency: string): Promise<BloodRequest[]> {
    const { db } = await import("./db");
    return await db
      .select()
      .from(bloodRequests)
      .where(and(eq(bloodRequests.urgency, urgency), eq(bloodRequests.status, 'active')));
  }

  // Donation operations
  async getDonations(): Promise<Donation[]> {
    const { db } = await import("./db");
    return await db
      .select()
      .from(donations)
      .orderBy(desc(donations.createdAt));
  }

  async getDonationsByDonor(donorId: number): Promise<Donation[]> {
    const { db } = await import("./db");
    return await db
      .select()
      .from(donations)
      .where(eq(donations.donorId, donorId))
      .orderBy(desc(donations.donationDate));
  }

  async createDonation(insertDonation: InsertDonation): Promise<Donation> {
    const { db } = await import("./db");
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
    const { db } = await import("./db");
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

class InMemoryStorage implements IStorage {
  private users: User[] = [];
  private bloodRequests: BloodRequest[] = [];
  private donations: Donation[] = [];
  private userIdCounter = 1;
  private requestIdCounter = 1;
  private donationIdCounter = 1;

  async getUser(id: number): Promise<User | undefined> {
    return this.users.find(u => u.id === id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return this.users.find(u => u.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const newUser: User = {
      id: this.userIdCounter++,
      createdAt: new Date(),
      updatedAt: new Date(),
      ...insertUser,
    } as unknown as User;
    this.users.push(newUser);
    return newUser;
  }

  async updateUser(id: number, updates: Partial<User>): Promise<User | undefined> {
    const idx = this.users.findIndex(u => u.id === id);
    if (idx === -1) return undefined;
    const updated: User = { ...this.users[idx], ...updates, updatedAt: new Date() } as User;
    this.users[idx] = updated;
    return updated;
  }

  async getBloodRequests(): Promise<BloodRequest[]> {
    return [...this.bloodRequests].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getBloodRequest(id: number): Promise<BloodRequest | undefined> {
    return this.bloodRequests.find(r => r.id === id);
  }

  async createBloodRequest(insertRequest: InsertBloodRequest): Promise<BloodRequest> {
    const request: BloodRequest = {
      id: this.requestIdCounter++,
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'active',
      ...insertRequest,
    } as unknown as BloodRequest;
    this.bloodRequests.push(request);
    return request;
  }

  async updateBloodRequest(id: number, updates: Partial<BloodRequest>): Promise<BloodRequest | undefined> {
    const idx = this.bloodRequests.findIndex(r => r.id === id);
    if (idx === -1) return undefined;
    const updated: BloodRequest = { ...this.bloodRequests[idx], ...updates, updatedAt: new Date() } as BloodRequest;
    this.bloodRequests[idx] = updated;
    return updated;
  }

  async getRequestsByBloodType(bloodType: string): Promise<BloodRequest[]> {
    return this.bloodRequests.filter(r => r.bloodType === bloodType && r.status === 'active');
  }

  async getRequestsByUrgency(urgency: string): Promise<BloodRequest[]> {
    return this.bloodRequests.filter(r => r.urgency === urgency && r.status === 'active');
  }

  async getDonations(): Promise<Donation[]> {
    return [...this.donations].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getDonationsByDonor(donorId: number): Promise<Donation[]> {
    return this.donations.filter(d => d.donorId === donorId).sort((a, b) => b.donationDate.getTime() - a.donationDate.getTime());
  }

  async createDonation(insertDonation: InsertDonation): Promise<Donation> {
    const donation: Donation = {
      id: this.donationIdCounter++,
      createdAt: new Date(),
      updatedAt: new Date(),
      ...insertDonation,
    } as unknown as Donation;
    this.donations.push(donation);
    return donation;
  }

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
    const compatibleBloodTypes = new Set(compatibilityMap[bloodType] || []);
    return this.users.filter(u => u.isDonor && u.isAvailable && u.location.toLowerCase().includes(String(location).toLowerCase()) && compatibleBloodTypes.has(u.bloodType as string));
  }
}

const shouldUseMemory = process.env.USE_MEMORY === '1' || !process.env.DATABASE_URL;
export const storage: IStorage = shouldUseMemory ? new InMemoryStorage() : new DatabaseStorage();
