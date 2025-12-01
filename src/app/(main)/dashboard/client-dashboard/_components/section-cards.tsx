import {
  TrendingUp,
  TrendingDown,
  BadgeDollarSign,
  Package,
  FileBox,
  Truck,
  SquareX,
  RotateCcw,
  ClockArrowUp,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function SectionCards() {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-6">
      <Card>
        <CardHeader>
          <div className="bg-destructive/10 w-fit rounded-lg p-2">
            <Package className="text-destructive size-5" />
          </div>
        </CardHeader>
        <CardContent className="flex size-full flex-col justify-between">
          <div className="space-y-1.5">
            <CardTitle>Total Orders</CardTitle>
            <CardDescription></CardDescription>
          </div>
          <p className="text-2xl font-medium tabular-nums">136</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <div className="bg-destructive/10 w-fit rounded-lg p-2">
            <FileBox className="text-destructive size-5" />
          </div>
        </CardHeader>
        <CardContent className="flex size-full flex-col justify-between">
          <div className="space-y-1.5">
            <CardTitle>Delivered Orders</CardTitle>
            <CardDescription></CardDescription>
          </div>
          <p className="text-2xl font-medium tabular-nums">136</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <div className="bg-destructive/10 w-fit rounded-lg p-2">
            <Truck className="text-destructive size-5" />
          </div>
        </CardHeader>
        <CardContent className="flex size-full flex-col justify-between">
          <div className="space-y-1.5">
            <CardTitle>Shipped</CardTitle>
            <CardDescription></CardDescription>
          </div>
          <p className="text-2xl font-medium tabular-nums">136</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <div className="bg-destructive/10 w-fit rounded-lg p-2">
            <SquareX className="text-destructive size-5" />
          </div>
        </CardHeader>
        <CardContent className="flex size-full flex-col justify-between">
          <div className="space-y-1.5">
            <CardTitle>Canceled</CardTitle>
            <CardDescription></CardDescription>
          </div>
          <p className="text-2xl font-medium tabular-nums">136</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <div className="bg-destructive/10 w-fit rounded-lg p-2">
            <RotateCcw className="text-destructive size-5" />
          </div>
        </CardHeader>
        <CardContent className="flex size-full flex-col justify-between">
          <div className="space-y-1.5">
            <CardTitle>Returned</CardTitle>
            <CardDescription></CardDescription>
          </div>
          <p className="text-2xl font-medium tabular-nums">136</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <div className="bg-destructive/10 w-fit rounded-lg p-2">
            <ClockArrowUp className="text-destructive size-5" />
          </div>
        </CardHeader>
        <CardContent className="flex size-full flex-col justify-between">
          <div className="space-y-1.5">
            <CardTitle>Pending</CardTitle>
            <CardDescription></CardDescription>
          </div>
          <p className="text-2xl font-medium tabular-nums">136</p>
        </CardContent>
      </Card>
    </div>
  );
}
