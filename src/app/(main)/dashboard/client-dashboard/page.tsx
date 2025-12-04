"use client";

import { useMemo, useState, useEffect } from "react";

import type { NextPage } from "next";

import {
  ColumnDef,
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
} from "@tanstack/react-table";
import { DateRange } from "react-day-picker";

import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { DataTable } from "./_components/data-table";
import { DataTablePagination } from "./_components/data-table-pagination";
import { DataTableViewOptions } from "./_components/data-table-view-options";
import { SectionCards } from "./_components/section-cards";

interface User {
  or_id: number;
  cl_id: number;
  cl_shop_name: string;
  area: string;
  zone: string;
  amonut: number;
  delcharge: number;
  order_date: string;
  status: string;
  caption: string;
}

const dummyData: User[] = [
  {
    or_id: 1,
    cl_id: 20,
    cl_shop_name: "rext",
    area: "chemmad",
    zone: "duabi",
    amonut: 2000,
    delcharge: 50,
    order_date: "2023-10-01",
    status: "pending",
    caption: "first order",
  },
  {
    or_id: 2,
    cl_id: 21,
    cl_shop_name: "shop2",
    area: "area2",
    zone: "zone2",
    amonut: 1500,
    delcharge: 40,
    order_date: "2023-10-05",
    status: "delivered",
    caption: "second order",
  },
  {
    or_id: 3,
    cl_id: 22,
    cl_shop_name: "rext",
    area: "area3",
    zone: "zone3",
    amonut: 3000,
    delcharge: 60,
    order_date: "2023-10-10",
    status: "pending",
    caption: "third order",
  },
];

const columns: ColumnDef<User>[] = [
  {
    accessorKey: "or_id",
    header: "Order ID",
  },
  {
    accessorKey: "cl_id",
    header: "Client ID ",
  },
  {
    accessorKey: "cl_shop_name",
    header: "Client Shop Name",
  },
  {
    accessorKey: "area",
    header: "Area",
  },
  {
    accessorKey: "zone",
    header: "Zone",
  },
  {
    accessorKey: "amonut",
    header: "Amount",
  },
  {
    accessorKey: "delcharge",
    header: "Delivery Charge",
  },
  {
    accessorKey: "order_date",
    header: "Order Date",
  },
  {
    accessorKey: "status",
    header: "Status",
  },
  {
    accessorKey: "caption",
    header: "Caption Name",
  },
  {
    accessorKey: "",
    header: "Action",
  },
];

const ClientDashboardPage: NextPage = () => {
  const [sorting, setSorting] = useState([]);
  const [columnFilters, setColumnFilters] = useState([]);
  const [columnVisibility, setColumnVisibility] = useState({});
  const [rowSelection, setRowSelection] = useState({});
  const [globalFilter, setGlobalFilter] = useState("");
  const [date, setDate] = useState<DateRange | undefined>();
  const [shopName, setShopName] = useState("");
  const [orderStatus, setOrderStatus] = useState("");

  const table = useReactTable({
    data: dummyData,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn: (row, columnId, filterValue) => {
      const value = row.getValue(columnId);
      return String(value).toLowerCase().includes(String(filterValue).toLowerCase());
    },
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      globalFilter,
    },
  });

  useEffect(() => {
    table.getColumn("cl_shop_name")?.setFilterValue(shopName);
  }, [shopName, table]);

  useEffect(() => {
    table.getColumn("status")?.setFilterValue(orderStatus);
  }, [orderStatus, table]);

  useEffect(() => {
    const from = date?.from;
    const to = date?.to;
    if (from && to) {
      table.setColumnFilters((currentFilters) => [
        ...currentFilters.filter((f) => f.id !== "order_date"),
        {
          id: "order_date",
          value: { from, to },
        },
      ]);
    }
  }, [date, table]);

  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      <SectionCards />
      <div className="overflow-hidden rounded rounded-sm bg-white p-3 shadow-lg">
        <div className="flex items-center gap-4 py-4">
          <Input
            placeholder="Search..."
            value={globalFilter ?? ""}
            onChange={(event) => setGlobalFilter(event.target.value)}
            className="max-w-sm"
          />

          <DataTableViewOptions table={table} />
        </div>
        <div className="rounded-md border">
          <DataTable table={table} columns={columns} />
        </div>
        <div className="flex items-center justify-end space-x-2 py-4">
          <DataTablePagination table={table} />
        </div>
      </div>
    </div>
  );
};

export default ClientDashboardPage;
