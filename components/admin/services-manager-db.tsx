"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Plus, Search } from "lucide-react"

import { ActionPill } from "@/components/admin/action-pill"
import { AdminPageHeader } from "@/components/admin/admin-page-header"
import {
  AdminTable,
  AdminTableBody,
  AdminTableCell,
  AdminTableHead,
  AdminTableHeader,
  AdminTableRow,
} from "@/components/admin/data-table"
import { StatusBadge } from "@/components/admin/status-badge"
import { useToast } from "@/components/toast-provider"
import {
  SERVICE_CATEGORIES,
  type AdminService,
  type ServiceStatus,
} from "@/lib/admin-data"

type FormState = {
  id: string | null
  name: string
  category: string
  price: string
  duration: string
  description: string
  status: ServiceStatus
  fileName: string
  imageUrl: string
}

const EMPTY_FORM: FormState = {
  id: null,
  name: "",
  category: "Haircut & Styling",
  price: "",
  duration: "",
  description: "",
  status: "Active",
  fileName: "No file chosen",
  imageUrl: "",
}

const serverUrl =
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000"

function mapService(service: {
  _id?: { toString(): string } | string
  id?: string
  serviceName?: string
  name?: string
  category?: string
  description?: string
  price?: number
  duration?: number
  image?: string
  status?: string
}): AdminService {
  return {
    id: String(service._id ?? service.id ?? ""),
    name: service.serviceName ?? service.name ?? "",
    category: service.category ?? "",
    price: Number(service.price ?? 0),
    duration: Number(service.duration ?? 0),
    description: service.description ?? "",
    image: service.image ?? "",
    status: service.status === "inactive" ? "Inactive" : "Active",
  }
}

export function ServicesManagerDb() {
  const toast = useToast()
  const [services, setServices] = useState<AdminService[]>([])
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [searchTerm, setSearchTerm] = useState("")
  const [appliedSearch, setAppliedSearch] = useState("")
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<AdminService | null>(null)
  const formRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const fetchServices = useCallback(async () => {
    setLoading(true)
    try {
      const response = await fetch(`${serverUrl}/api/services/admin/all`, {
        credentials: "include",
      })
      const result = await response.json()
      if (!response.ok) {
        throw new Error(result.message || "Failed to load services")
      }
      setServices(result.map(mapService))
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to load services",
      )
    } finally {
      setLoading(false)
    }
  }, [toast])

  useEffect(() => {
    fetchServices()
  }, [fetchServices])

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const handleAddNew = () => {
    setForm(EMPTY_FORM)
    if (fileInputRef.current) fileInputRef.current.value = ""
    scrollToForm()
  }

  const handleEdit = (service: AdminService) => {
    setForm({
      id: service.id,
      name: service.name,
      category: service.category,
      price: String(service.price),
      duration: String(service.duration),
      description: service.description,
      status: service.status,
      fileName: "Current image selected",
      imageUrl: service.image,
    })
    scrollToForm()
  }

  const uploadImage = async (file: File) => {
    const data = new FormData()
    data.append("file", file)
    const response = await fetch(`${serverUrl}/api/upload/image`, {
      method: "POST",
      body: data,
    })
    const result = await response.json()
    if (!response.ok) {
      throw new Error(result.message || "Image upload failed")
    }
    return result.url as string
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitting(true)

    try {
      const trimmedName = form.name.trim()
      const parsedPrice = Number(form.price)
      const parsedDuration = Number(form.duration)
      const file = fileInputRef.current?.files?.[0]

      if (!trimmedName || !form.description.trim()) {
        throw new Error("Service name and description are required")
      }
      if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
        throw new Error("Price must be a positive number")
      }
      if (!Number.isFinite(parsedDuration) || parsedDuration <= 0) {
        throw new Error("Duration must be a positive number")
      }
      if (!form.id && !file) {
        throw new Error("Service image is required")
      }

      const imageUrl = file ? await uploadImage(file) : form.imageUrl
      if (!imageUrl) throw new Error("Service image is required")

      const body = {
        serviceName: trimmedName,
        category: form.category,
        description: form.description.trim(),
        price: parsedPrice,
        duration: parsedDuration,
        image: imageUrl,
        status: form.status === "Active" ? "active" : "inactive",
      }
      const response = await fetch(
        form.id ? `${serverUrl}/api/services/${form.id}` : `${serverUrl}/api/services`,
        {
          method: form.id ? "PUT" : "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        },
      )
      const result = await response.json()
      if (!response.ok) {
        throw new Error(result.message || "Failed to save service")
      }

      toast.success(form.id ? "Service updated." : "Service created.")
      setForm(EMPTY_FORM)
      if (fileInputRef.current) fileInputRef.current.value = ""
      await fetchServices()
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to save service",
      )
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`${serverUrl}/api/services/${id}`, {
        method: "DELETE",
        credentials: "include",
      })
      if (!response.ok) {
        const result = await response.json()
        throw new Error(result.message || "Failed to delete service")
      }
      toast.success("Service deleted.")
      setDeleteTarget(null)
      if (form.id === id) setForm(EMPTY_FORM)
      await fetchServices()
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete service",
      )
    }
  }

  const filteredServices = services.filter((service) => {
    const query = appliedSearch.trim().toLowerCase()
    if (!query) return true
    return (
      service.name.toLowerCase().includes(query) ||
      service.category.toLowerCase().includes(query)
    )
  })

  return (
    <>
      <AdminPageHeader
        title="Manage Services"
        action={
          <ActionPill size="md" onClick={handleAddNew}>
            <Plus className="h-4 w-4" />
            <span>Add New Service</span>
          </ActionPill>
        }
      />

      <div className="flex flex-col gap-6 p-6 sm:p-8">
        <div className="order-2 space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-end">
            <div className="flex h-9 items-center gap-2 rounded-full border border-[#EAECF0] bg-white px-3.5 sm:w-[250px]">
              <Search className="h-3.5 w-3.5 shrink-0 text-[#98A2B3]" />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") setAppliedSearch(searchTerm)
                }}
                placeholder="Search services"
                aria-label="Search services"
                className="min-w-0 flex-1 bg-transparent text-xs text-[#101828] outline-none placeholder:text-[#98A2B3]"
              />
            </div>
            <ActionPill size="md" onClick={() => setAppliedSearch(searchTerm)}>
              <Search className="h-3.5 w-3.5" />
              <span>Search</span>
            </ActionPill>
          </div>

          <AdminTable>
            <AdminTableHeader>
              <AdminTableHead>Service</AdminTableHead>
              <AdminTableHead>Category</AdminTableHead>
              <AdminTableHead>Price</AdminTableHead>
              <AdminTableHead>Duration</AdminTableHead>
              <AdminTableHead>Status</AdminTableHead>
              <AdminTableHead className="text-right">Actions</AdminTableHead>
            </AdminTableHeader>
            <AdminTableBody>
              {loading && (
                <AdminTableRow>
                  <AdminTableCell>Loading services...</AdminTableCell>
                </AdminTableRow>
              )}
              {!loading && filteredServices.length === 0 && (
                <AdminTableRow>
                  <AdminTableCell>No services found.</AdminTableCell>
                </AdminTableRow>
              )}
              {!loading &&
                filteredServices.map((service) => (
                  <AdminTableRow key={service.id}>
                    <AdminTableCell>
                      <div className="flex items-center gap-3">
                        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[#EAECF0] bg-[#F2F4F7]">
                          <Image
                            src={service.image}
                            alt={service.name}
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                        <span className="font-medium text-[#101828]">
                          {service.name}
                        </span>
                      </div>
                    </AdminTableCell>
                    <AdminTableCell>
                      <StatusBadge variant="teal">{service.category}</StatusBadge>
                    </AdminTableCell>
                    <AdminTableCell className="font-medium text-[#101828]">
                      ${service.price.toFixed(2)}
                    </AdminTableCell>
                    <AdminTableCell className="text-[#667085]">
                      {service.duration} min
                    </AdminTableCell>
                    <AdminTableCell>
                      <StatusBadge
                        variant={
                          service.status === "Active" ? "success" : "neutral"
                        }
                      >
                        {service.status}
                      </StatusBadge>
                    </AdminTableCell>
                    <AdminTableCell>
                      <div className="flex items-center justify-end gap-2">
                        <ActionPill
                          variant="outline"
                          onClick={() => handleEdit(service)}
                        >
                          Edit
                        </ActionPill>
                        <ActionPill
                          variant="danger"
                          onClick={() => setDeleteTarget(service)}
                        >
                          Delete
                        </ActionPill>
                      </div>
                    </AdminTableCell>
                  </AdminTableRow>
                ))}
            </AdminTableBody>
          </AdminTable>
        </div>

        <section
          ref={formRef}
          className="order-1 rounded-2xl border border-[#EAECF0] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-7"
        >
          <h2 className="font-playfair text-2xl font-bold tracking-tight text-[#101828]">
            Add or update service
          </h2>
          <p className="mt-1 text-xs text-[#667085]">
            Upload a service image via ImgBB and set positive price and duration.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#344054]">
                  Service Name
                </span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      name: event.target.value,
                    }))
                  }
                  placeholder="Service name"
                  className="w-full rounded-xl border border-[#EAECF0] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#101828] focus:border-[#0F6258] focus:outline-none"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#344054]">
                  Service Category
                </span>
                <select
                  value={form.category}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      category: event.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-[#EAECF0] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#101828] focus:border-[#0F6258] focus:outline-none"
                >
                  {SERVICE_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#344054]">
                  Price (USD)
                </span>
                <input
                  type="number"
                  min={1}
                  step="0.01"
                  value={form.price}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      price: event.target.value,
                    }))
                  }
                  placeholder="Price"
                  className="w-full rounded-xl border border-[#EAECF0] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#101828] focus:border-[#0F6258] focus:outline-none"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#344054]">
                  Estimated Duration (minutes)
                </span>
                <input
                  type="number"
                  min={5}
                  step={5}
                  value={form.duration}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      duration: event.target.value,
                    }))
                  }
                  placeholder="Duration"
                  className="w-full rounded-xl border border-[#EAECF0] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#101828] focus:border-[#0F6258] focus:outline-none"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#344054]">
                Description
              </span>
              <textarea
                rows={4}
                value={form.description}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    description: event.target.value,
                  }))
                }
                placeholder="Service description"
                className="w-full resize-y rounded-xl border border-[#EAECF0] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#101828] focus:border-[#0F6258] focus:outline-none"
              />
            </label>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-[#344054]">
                  Service Image (Upload)
                </span>
                <div className="flex items-center gap-3 pt-1">
                  <input
                    ref={fileInputRef}
                    id="service-image-upload"
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(event) => {
                      const file = event.target.files?.[0]
                      setForm((current) => ({
                        ...current,
                        fileName: file ? file.name : "No file chosen",
                      }))
                    }}
                  />
                  <label
                    htmlFor="service-image-upload"
                    className="inline-flex cursor-pointer items-center rounded-full bg-[#0F6258] px-4 py-2 text-xs font-medium text-white hover:bg-[#0B4D45]"
                  >
                    Choose File
                  </label>
                  <span className="truncate text-xs text-[#667085]">
                    {form.fileName}
                  </span>
                </div>
              </div>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#344054]">
                  Service Status
                </span>
                <select
                  value={form.status}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      status: event.target.value as ServiceStatus,
                    }))
                  }
                  className="w-full rounded-xl border border-[#EAECF0] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#101828] focus:border-[#0F6258] focus:outline-none"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </label>
            </div>

            <div className="flex justify-end pt-2">
              <ActionPill type="submit" size="md" disabled={submitting}>
                {submitting ? "Saving..." : "Save Service"}
              </ActionPill>
            </div>
          </form>
        </section>
      </div>

      {deleteTarget && (
        <div
          role="presentation"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#101828]/45 px-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDeleteTarget(null)
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-service-title"
            className="w-full max-w-[380px] rounded-2xl bg-white p-5 shadow-2xl"
          >
            <h2
              id="delete-service-title"
              className="font-playfair text-xl font-bold text-[#101828]"
            >
              Delete service?
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#667085]">
              <span className="font-medium text-[#344054]">
                {deleteTarget.name}
              </span>{" "}
              will be permanently removed. This action cannot be undone.
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-full border border-[#dfe5e3] px-4 py-2 text-sm font-medium text-[#344054] hover:bg-[#f8faf9]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDelete(deleteTarget.id)}
                className="rounded-full bg-[#b42318] px-4 py-2 text-sm font-medium text-white hover:bg-[#912018]"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
