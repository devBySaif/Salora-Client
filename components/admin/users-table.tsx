"use client"

import { useCallback, useEffect, useState } from "react"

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
import { type AdminUser } from "@/lib/admin-data"
import { useToast } from "@/components/toast-provider"
import { cn } from "@/lib/utils"

export function UsersTable() {
  const toast = useToast()
  const [users, setUsers] = useState<AdminUser[]>([])
  const [loading, setLoading] = useState(true)

  const fetchUsers = useCallback(async () => {
    setLoading(true)
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000"}/api/users/admin/all`,
        { credentials: "include" },
      )
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || "Failed to load")
      setUsers(
        result.map((user: {
          _id: string
          name?: string
          email?: string
          role?: string
          isBlocked?: boolean
        }) => ({
          id: String(user._id),
          initial: (user.name || "C").charAt(0).toUpperCase(),
          name: user.name || "Customer",
          email: user.email || "",
          role: user.role || "customer",
          status: user.isBlocked ? "Blocked" : "Active",
        })),
      )
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load")
    } finally {
      setLoading(false)
    }
  }, [toast])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  const toggleStatus = async (id: string, blocked: boolean) => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000"}/api/users/${id}/block`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isBlocked: blocked }),
        },
      )
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || "Update failed")
      toast.success(blocked ? "User blocked." : "User unblocked.")
      await fetchUsers()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Update failed")
    }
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
        {loading && (
          <AdminTableRow>
            <AdminTableCell>Loading users...</AdminTableCell>
          </AdminTableRow>
        )}
        {!loading && users.length === 0 && (
          <AdminTableRow>
            <AdminTableCell>No users.</AdminTableCell>
          </AdminTableRow>
        )}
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
                    onClick={() => toggleStatus(user.id, true)}
                  >
                    Block User
                  </ActionPill>
                ) : (
                  <ActionPill
                    variant="outline-teal"
                    onClick={() => toggleStatus(user.id, false)}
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
