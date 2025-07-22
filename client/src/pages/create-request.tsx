import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navbar from "@/components/navbar";
import { useAuth } from "@/App";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { BLOOD_TYPES, URGENCY_LEVELS } from "@/lib/constants";
import { Heart, Calendar, MapPin, User } from "lucide-react";

const createRequestSchema = z.object({
  patientName: z.string().min(2, "Patient name is required"),
  bloodType: z.enum(BLOOD_TYPES),
  quantity: z.number().min(1, "Quantity must be at least 1").max(10, "Quantity cannot exceed 10"),
  urgency: z.enum(URGENCY_LEVELS.map(level => level.value) as [string, ...string[]]),
  hospital: z.string().min(2, "Hospital name is required"),
  location: z.string().min(2, "Location is required"),
  requiredBy: z.string().min(1, "Required by date is required"),
  contactPhone: z.string().min(10, "Valid phone number is required"),
  description: z.string().optional(),
});

type CreateRequestForm = z.infer<typeof createRequestSchema>;

export default function CreateRequest() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<CreateRequestForm>({
    resolver: zodResolver(createRequestSchema),
    defaultValues: {
      patientName: "",
      bloodType: "O+",
      quantity: 1,
      urgency: "MEDIUM",
      hospital: "",
      location: user?.location || "",
      requiredBy: "",
      contactPhone: user?.phone || "",
      description: "",
    },
  });

  const createRequestMutation = useMutation({
    mutationFn: async (data: CreateRequestForm) => {
      const requestData = {
        ...data,
        requesterId: user!.id,
        requiredBy: new Date(data.requiredBy).toISOString(),
        quantity: Number(data.quantity),
      };
      
      const response = await apiRequest("POST", "/api/blood-requests", requestData);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/blood-requests"] });
      toast({
        title: "Request Created",
        description: "Your blood request has been posted successfully. Donors will be notified.",
      });
      setLocation("/requests");
    },
    onError: (error) => {
      toast({
        title: "Failed to create request",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: CreateRequestForm) => {
    createRequestMutation.mutate(data);
  };

  // Set minimum date to today
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 bg-medical-red rounded-lg flex items-center justify-center">
                <Heart className="text-white" size={24} />
              </div>
            </div>
            <CardTitle className="text-2xl">Create Blood Request</CardTitle>
            <p className="neutral-medium">
              Post a request to find compatible blood donors in your area
            </p>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Patient Information */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <User className="text-red-500" size={20} />
                  <h3 className="text-lg font-semibold">Patient Information</h3>
                </div>
                
                <div>
                  <Label htmlFor="patientName">Patient Name</Label>
                  <Input
                    id="patientName"
                    {...form.register("patientName")}
                    className="mt-1"
                    placeholder="Enter patient's full name"
                  />
                  {form.formState.errors.patientName && (
                    <p className="text-sm text-red-600 mt-1">
                      {form.formState.errors.patientName.message}
                    </p>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="bloodType">Blood Type Needed</Label>
                    <Select onValueChange={(value) => form.setValue("bloodType", value as any)}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select blood type" />
                      </SelectTrigger>
                      <SelectContent>
                        {BLOOD_TYPES.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {form.formState.errors.bloodType && (
                      <p className="text-sm text-red-600 mt-1">
                        {form.formState.errors.bloodType.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="quantity">Quantity (bags)</Label>
                    <Input
                      id="quantity"
                      type="number"
                      min="1"
                      max="10"
                      {...form.register("quantity", { valueAsNumber: true })}
                      className="mt-1"
                      placeholder="Number of bags needed"
                    />
                    {form.formState.errors.quantity && (
                      <p className="text-sm text-red-600 mt-1">
                        {form.formState.errors.quantity.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Request Details */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="text-red-500" size={20} />
                  <h3 className="text-lg font-semibold">Request Details</h3>
                </div>

                <div>
                  <Label htmlFor="urgency">Urgency Level</Label>
                  <Select onValueChange={(value) => form.setValue("urgency", value as any)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select urgency level" />
                    </SelectTrigger>
                    <SelectContent>
                      {URGENCY_LEVELS.map((level) => (
                        <SelectItem key={level.value} value={level.value}>
                          {level.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {form.formState.errors.urgency && (
                    <p className="text-sm text-red-600 mt-1">
                      {form.formState.errors.urgency.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="requiredBy">Required By</Label>
                  <Input
                    id="requiredBy"
                    type="datetime-local"
                    min={today}
                    {...form.register("requiredBy")}
                    className="mt-1"
                  />
                  {form.formState.errors.requiredBy && (
                    <p className="text-sm text-red-600 mt-1">
                      {form.formState.errors.requiredBy.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="description">Additional Details (Optional)</Label>
                  <Textarea
                    id="description"
                    {...form.register("description")}
                    className="mt-1"
                    placeholder="Any additional information about the patient's condition or special requirements..."
                    rows={3}
                  />
                </div>
              </div>

              {/* Location Information */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="text-red-500" size={20} />
                  <h3 className="text-lg font-semibold">Location Information</h3>
                </div>

                <div>
                  <Label htmlFor="hospital">Hospital/Medical Center</Label>
                  <Input
                    id="hospital"
                    {...form.register("hospital")}
                    className="mt-1"
                    placeholder="Name of hospital or medical facility"
                  />
                  {form.formState.errors.hospital && (
                    <p className="text-sm text-red-600 mt-1">
                      {form.formState.errors.hospital.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    {...form.register("location")}
                    className="mt-1"
                    placeholder="City, State or detailed address"
                  />
                  {form.formState.errors.location && (
                    <p className="text-sm text-red-600 mt-1">
                      {form.formState.errors.location.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="contactPhone">Contact Phone</Label>
                  <Input
                    id="contactPhone"
                    type="tel"
                    {...form.register("contactPhone")}
                    className="mt-1"
                    placeholder="Phone number for donors to contact"
                  />
                  {form.formState.errors.contactPhone && (
                    <p className="text-sm text-red-600 mt-1">
                      {form.formState.errors.contactPhone.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-6 border-t">
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setLocation("/dashboard")}
                    className="sm:w-auto"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={createRequestMutation.isPending}
                    className="bg-medical-red hover:bg-red-600 text-white sm:flex-1"
                  >
                    {createRequestMutation.isPending ? "Creating Request..." : "Create Blood Request"}
                  </Button>
                </div>
                
                <p className="text-sm neutral-medium mt-2">
                  By creating this request, you agree that the information provided is accurate and consent to be contacted by potential donors.
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
