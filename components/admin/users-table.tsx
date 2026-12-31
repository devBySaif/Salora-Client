"use client"

import { useState } from "react"

import { ActionPill } from "@/components/admin/action-pill"
import {
  AdminTable,
  AdminTableBody,
  AdminTableCell,
  AdminTableHead,
  AdminTableHeader,
  AdminTableRow,
} from "@/components/admin/data-table"
import { StatusBadge } from "@/components/admin/status-badge"
import { INITIAL_USERS, type AdminUser } from "@/lib/admin-data"
import { cn } from "@/lib/utils"

export function UsersTable() {
  const [users, setUsers] = useState<AdminUser[]>(INITIAL_USERS)

  const toggleStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id
          ? {
              ...user,
              status: user.status === "Active" ? "Blocked" : "Active",
            }
          : user
      )
    )
  }

  return (
    <AdminTable>
      <AdminTableHeader>
        <AdminTableHead>Customer</AdminTableHead>
        <AdminTableHead>Email</AdminTableHead>
        <AdminTableHead>Role</AdminTableHead>
        <AdminTableHead>Status</AdminTableHead>
        <AdminTableHead className="text-right">Action</AdminTableHead>
      </AdminTableHeader>
      <AdminTableBody>
        {users.map((user) => {
          const isActive = user.status === "Active"

          return (
            <AdminTableRow key={user.id}>
              <AdminTableCell>
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                      isActive
                        ? "bg-[#101828] text-white"
                        : "bg-[#EAECF0] text-[#475467]"
                    )}
                  >
                    {user.initial}
                  </div>
                  <span className="font-medium text-[#101828]">
                    {user.name}
                  </span>
                </div>
              </AdminTableCell>
              <AdminTableCell className="text-xs text-[#667085]">
                {user.email}
              </AdminTableCell>
              <AdminTableCell>
                <StatusBadge variant="teal">{user.role}</StatusBadge>
              </AdminTableCell>
              <AdminTableCell>
                <StatusBadge variant={isActive ? "success" : "danger"}>
                  {user.status}
                </StatusBadge>
              </AdminTableCell>
              <AdminTableCell className="text-right">
                {isActive ? (
                  <ActionPill
                    variant="danger"
                    onClick={() => toggleStatus(user.id)}
                  >
                    Block User
                  </ActionPill>
                ) : (
                  <ActionPill
                    variant="outline-teal"
                    onClick={() => toggleStatus(user.id)}
                  >
                    Unblock
                  </ActionPill>
                )}
              </AdminTableCell>
            </AdminTableRow>
          )
        })}
      </AdminTableBody>
    </AdminTable>
  )
}
