import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface UserCardProps {
  name: string;
  age: number;
}

export function UserCard({ name, age }: UserCardProps) {
  return (
    <Card className="w-[300px] bg-blue-100">
      <CardHeader>
        <CardTitle>User Profile</CardTitle>
      </CardHeader>
      <CardContent>
        <p>
          <strong>Name:</strong> {name}
        </p>
        <p>
          <strong>Age:</strong> {age}
        </p>
      </CardContent>
    </Card>
  );
}
