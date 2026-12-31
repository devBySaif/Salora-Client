"use client"

import { useRef, useState } from "react"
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
import {
  INITIAL_SERVICES,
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
}

const EMPTY_FORM: FormState = {
  id: null,
  name: "",
  category: "Haircut",
  price: "15",
  duration: "45",
  description: "",
  status: "Active",
  fileName: "No file chosen",
}

export function ServicesManager() {
  const [services, setServices] = useState<AdminService[]>(INITIAL_SERVICES)
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [searchTerm, setSearchTerm] = useState("")
  const [appliedSearch, setAppliedSearch] = useState("")
  const formRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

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
    })
    scrollToForm()
  }

  const handleDelete = (id: string) => {
    setServices((prev) => prev.filter((item) => item.id !== id))
    if (form.id === id) setForm(EMPTY_FORM)
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmedName = form.name.trim()
    if (!trimmedName) return

    const parsedPrice = Math.max(0, Number(form.price) || 0)
    const parsedDuration = Math.max(5, Number(form.duration) || 30)

    if (form.id) {
      setServices((prev) =>
        prev.map((item) =>
          item.id === form.id
            ? {
                ...item,
                name: trimmedName,
                category: form.category,
                price: parsedPrice,
                duration: parsedDuration,
                description: form.description.trim(),
                status: form.status,
              }
            : item
        )
      )
    } else {
      const nextService: AdminService = {
        id: `srv-${Date.now()}`,
        name: trimmedName,
        category: form.category,
        price: parsedPrice,
        duration: parsedDuration,
        description: form.description.trim(),
        image: "/categories/haircut.jpg",
        status: form.status,
      }
      setServices((prev) => [...prev, nextService])
    }

    setForm(EMPTY_FORM)
    if (fileInputRef.current) fileInputRef.current.value = ""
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
                  if (event.key === "Enter") {
                    setAppliedSearch(searchTerm)
                  }
                }}
                placeholder="Search services"
                aria-label="Search services"
                className="min-w-0 flex-1 bg-transparent text-xs text-[#101828] outline-none placeholder:text-[#98A2B3]"
              />
            </div>
            <ActionPill
              size="md"
              onClick={() => setAppliedSearch(searchTerm)}
            >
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
            {filteredServices.map((service) => (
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
                    variant={service.status === "Active" ? "success" : "neutral"}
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
                      onClick={() => handleDelete(service.id)}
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
            Upload a service image via ImgBB and set positive price and duration
            values.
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
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="e.g. Executive Skin Fade"
                  className="w-full rounded-xl border border-[#EAECF0] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:border-[#0F6258] focus:bg-white focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#344054]">
                  Service Category
                </span>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, category: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#EAECF0] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#101828] focus:border-[#0F6258] focus:bg-white focus:outline-none"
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
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, price: e.target.value }))
                  }
                  placeholder="15"
                  className="w-full rounded-xl border border-[#EAECF0] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:border-[#0F6258] focus:bg-white focus:outline-none"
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
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, duration: e.target.value }))
                  }
                  placeholder="45"
                  className="w-full rounded-xl border border-[#EAECF0] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:border-[#0F6258] focus:bg-white focus:outline-none"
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
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, description: e.target.value }))
                }
                placeholder="Describe what is included in this grooming service..."
                className="w-full resize-y rounded-xl border border-[#EAECF0] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:border-[#0F6258] focus:bg-white focus:outline-none"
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
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      setForm((prev) => ({
                        ...prev,
                        fileName: file ? file.name : "No file chosen",
                      }))
                    }}
                  />
                  <label
                    htmlFor="service-image-upload"
                    className="inline-flex cursor-pointer items-center rounded-full bg-[#0F6258] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0B4D45]"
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
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      status: e.target.value as ServiceStatus,
                    }))
                  }
                  className="w-full rounded-xl border border-[#EAECF0] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#101828] focus:border-[#0F6258] focus:bg-white focus:outline-none"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </label>
            </div>

            <div className="flex justify-end pt-2">
              <ActionPill type="submit" size="md">
                Save Service
              </ActionPill>
            </div>
          </form>
        </section>
      </div>
    </>
  )
}
