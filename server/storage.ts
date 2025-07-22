import { users, bloodRequests, donations, type User, type InsertUser, type BloodRequest, type InsertBloodRequest, type Donation, type InsertDonation } from "@shared/schema";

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

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private bloodRequests: Map<number, BloodRequest>;
  private donations: Map<number, Donation>;
  private currentUserId: number;
  private currentRequestId: number;
  private currentDonationId: number;

  constructor() {
    this.users = new Map();
    this.bloodRequests = new Map();
    this.donations = new Map();
    this.currentUserId = 1;
    this.currentRequestId = 1;
    this.currentDonationId = 1;
  }

  // User operations
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { 
      ...insertUser, 
      id, 
      createdAt: new Date(),
      lastDonation: null,
      isDonor: insertUser.isDonor ?? true,
      isAvailable: insertUser.isAvailable ?? true
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: number, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Blood request operations
  async getBloodRequests(): Promise<BloodRequest[]> {
    return Array.from(this.bloodRequests.values())
      .sort((a, b) => {
        // Sort by urgency first, then by creation date
        const urgencyOrder = { 'URGENT': 0, 'HIGH': 1, 'MEDIUM': 2, 'LOW': 3 };
        const urgencyA = urgencyOrder[a.urgency as keyof typeof urgencyOrder] ?? 4;
        const urgencyB = urgencyOrder[b.urgency as keyof typeof urgencyOrder] ?? 4;
        
        if (urgencyA !== urgencyB) return urgencyA - urgencyB;
        return new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime();
      });
  }

  async getBloodRequest(id: number): Promise<BloodRequest | undefined> {
    return this.bloodRequests.get(id);
  }

  async createBloodRequest(insertRequest: InsertBloodRequest): Promise<BloodRequest> {
    const id = this.currentRequestId++;
    const request: BloodRequest = { 
      ...insertRequest, 
      id, 
      createdAt: new Date(),
      description: insertRequest.description ?? null,
      status: insertRequest.status ?? "active"
    };
    this.bloodRequests.set(id, request);
    return request;
  }

  async updateBloodRequest(id: number, updates: Partial<BloodRequest>): Promise<BloodRequest | undefined> {
    const request = this.bloodRequests.get(id);
    if (!request) return undefined;
    
    const updatedRequest = { ...request, ...updates };
    this.bloodRequests.set(id, updatedRequest);
    return updatedRequest;
  }

  async getRequestsByBloodType(bloodType: string): Promise<BloodRequest[]> {
    return Array.from(this.bloodRequests.values())
      .filter(request => request.bloodType === bloodType && request.status === 'active');
  }

  async getRequestsByUrgency(urgency: string): Promise<BloodRequest[]> {
    return Array.from(this.bloodRequests.values())
      .filter(request => request.urgency === urgency && request.status === 'active');
  }

  // Donation operations
  async getDonations(): Promise<Donation[]> {
    return Array.from(this.donations.values())
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getDonationsByDonor(donorId: number): Promise<Donation[]> {
    return Array.from(this.donations.values())
      .filter(donation => donation.donorId === donorId)
      .sort((a, b) => new Date(b.donationDate).getTime() - new Date(a.donationDate).getTime());
  }

  async createDonation(insertDonation: InsertDonation): Promise<Donation> {
    const id = this.currentDonationId++;
    const donation: Donation = { 
      ...insertDonation, 
      id, 
      createdAt: new Date(),
      status: insertDonation.status ?? "completed",
      requestId: insertDonation.requestId ?? null
    };
    this.donations.set(id, donation);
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
    
    return Array.from(this.users.values())
      .filter(user => 
        user.isDonor && 
        user.isAvailable && 
        compatibleBloodTypes.includes(user.bloodType) &&
        user.location.toLowerCase().includes(location.toLowerCase())
      );
  }
}

export const storage = new MemStorage();
