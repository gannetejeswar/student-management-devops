
export interface Student {
  id: number;
  name: string;
  email: string;
  course: string;
  status: "Active" | "Pending" | "Inactive";
}
