"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Download, 
  Edit, 
  Trash2, 
  Eye,
  ArrowUpRight,
  ArrowDownLeft,
  CreditCard,
  Banknote,
  TrendingUp,
  TrendingDown,
  Calendar,
  DollarSign,
  CheckCircle,
  Landmark,
  Smartphone,
  ScrollText,
  Wallet,
  Clock
} from "lucide-react"

type Tx = {
  id: string
  type: "Credit" | "Debit"
  description: string
  amount: number
  date: string
  category: string
  status: "Completed" | "Pending" | "Failed"
  account: string
  channel: "cash" | "bank" | "upi" | "cheque" | "loans"
  reference?: string
}

export default function TransactionsPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")

  useEffect(() => {
    setIsVisible(true)
  }, [])

  // Move transactions to state for manual actions
  const [transactions, setTransactions] = useState<Tx[]>([
    { id: "CSH-001", type: "Credit", description: "Cash sales", amount: 5000, date: "2024-12-15", category: "Income", status: "Completed", account: "Cash", channel: "cash", reference: "CSH" },
    { id: "CSH-002", type: "Debit", description: "Office expenses", amount: 2500, date: "2024-12-14", category: "Expenses", status: "Completed", account: "Cash", channel: "cash", reference: "CSH" },
    { id: "BNK-001", type: "Credit", description: "Client bank transfer", amount: 12000, date: "2024-12-13", category: "Income", status: "Pending", account: "Business Account", channel: "bank", reference: "BNK" },
    { id: "UPI-001", type: "Debit", description: "UPI purchase", amount: 800, date: "2024-12-12", category: "Expenses", status: "Completed", account: "UPI", channel: "upi", reference: "UPI" },
    { id: "CHQ-001", type: "Credit", description: "Cheque received", amount: 7000, date: "2024-12-10", category: "Income", status: "Completed", account: "Bank", channel: "cheque", reference: "CHQ-001" },
    { id: "CHQ-002", type: "Credit", description: "Cheque from vendor", amount: 12000, date: "2024-12-16", category: "Income", status: "Pending", account: "Bank", channel: "cheque", reference: "CHQ-002" },
    { id: "LOAN-001", type: "Credit", description: "Business Loan disbursal", amount: 500000, date: "2024-11-15", category: "Loans", status: "Completed", account: "Bank", channel: "loans", reference: "LOAN-001" },
    { id: "LOAN-002", type: "Credit", description: "Equipment Loan disbursal", amount: 200000, date: "2024-10-10", category: "Loans", status: "Completed", account: "Bank", channel: "loans", reference: "LOAN-002" },
    { id: "LOAN-002-EMI-01", type: "Debit", description: "EMI payment", amount: 125000, date: "2024-11-10", category: "Loans", status: "Completed", account: "Bank", channel: "loans", reference: "LOAN-002" },
  ])

  // Loan meta (name, principal override, EMI, next due date, status). Users can update via dialog.
  const [loanMeta, setLoanMeta] = useState<Record<string, { name: string; principal?: number; emi?: number; nextDueDate?: string; status?: "Active" | "Closed" }>>({
    "LOAN-001": { name: "Business Loan", principal: 500000, emi: 25000, nextDueDate: "2024-12-20", status: "Active" },
    "LOAN-002": { name: "Equipment Loan", principal: 200000, emi: 15000, nextDueDate: "2024-12-25", status: "Active" },
  })

  // Derived stats to match the first screenshot (auto-updates when transactions change)
  const totalInflow = transactions.filter(t => t.type === "Credit").reduce((s, t) => s + t.amount, 0)
  const totalOutflow = transactions.filter(t => t.type === "Debit").reduce((s, t) => s + t.amount, 0)
  const netBalance = totalInflow - totalOutflow
  const pendingCheques = transactions.filter(t => t.channel === "cheque" && t.status !== "Completed").length

  // Action state
  const [selectedTx, setSelectedTx] = useState<Tx | null>(null)
  const [isViewOpen, setIsViewOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [editForm, setEditForm] = useState<Omit<Tx, "id"> & { id?: string }>({
    id: "",
    type: "Credit",
    description: "",
    amount: 0,
    date: "",
    category: "",
    status: "Completed",
    account: "",
    channel: "cash",
  })

  // Add Transaction state
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [addForm, setAddForm] = useState<{
    type: "Credit" | "Debit" | "";
    mode: "Cash" | "Bank" | "UPI" | "Cheque" | "Loans" | "";
    amount: number;
    date: string;
    description: string;
    reference: string;
    category: string;
    notes: string;
  }>({
    type: "",
    mode: "",
    amount: 0,
    date: new Date().toISOString().split("T")[0],
    description: "",
    reference: "",
    category: "",
    notes: "",
  })

  // Handlers
  const handleView = (tx: Tx) => {
    setSelectedTx(tx)
    setIsViewOpen(true)
  }
  const handleEdit = (tx: Tx) => {
    setSelectedTx(tx)
    setEditForm({ ...tx })
    setIsEditOpen(true)
  }
  const handleDownloadReceipt = (tx: Tx) => {
    const content = [
      `Transaction: ${tx.id}`,
      `Date: ${tx.date}`,
      `Type: ${tx.type}`,
      `Description: ${tx.description}`,
      `Category: ${tx.category}`,
      `Account: ${tx.account}`,
      `Amount: ₹${tx.amount.toLocaleString()}`,
      `Status: ${tx.status}`,
    ].join("\n")
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `transaction-${tx.id}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }
  const handleDelete = (tx: Tx) => {
    setSelectedTx(tx)
    setIsDeleteOpen(true)
  }
  const confirmDelete = () => {
    if (!selectedTx) return
    setTransactions(prev => prev.filter(t => t.id !== selectedTx.id))
    setIsDeleteOpen(false)
    setSelectedTx(null)
  }
  const saveEdit = () => {
    if (!editForm.id) return
    setTransactions(prev => prev.map(t => (t.id === editForm.id ? { ...(editForm as Tx) } : t)))
    setIsEditOpen(false)
    setSelectedTx(null)
  }

  const resetAddForm = () => {
    setAddForm({
      type: "",
      mode: "",
      amount: 0,
      date: new Date().toISOString().split("T")[0],
      description: "",
      reference: "",
      category: "",
      notes: "",
    })
  }

  const handleSaveTransaction = () => {
    if (!addForm.type || !addForm.mode || !addForm.date || !addForm.description || addForm.amount <= 0) {
      alert("Please fill all required fields.")
      return
    }

    // Map Mode -> channel + default account
    const modeToChannel: Record<string, Tx["channel"]> = {
      Cash: "cash",
      Bank: "bank",
      UPI: "upi",
      Cheque: "cheque",
      Loans: "loans",
    }
    const modeToAccount: Record<string, string> = {
      Cash: "Cash",
      Bank: "Business Account",
      UPI: "UPI",
      Cheque: "Bank",
      Loans: "Bank",
    }
    const channel = modeToChannel[addForm.mode]
    const account = modeToAccount[addForm.mode]

    // Generate next ID by channel prefix
    const prefix: Record<Tx["channel"], string> = {
      cash: "CSH",
      bank: "BNK",
      upi: "UPI",
      cheque: "CHQ",
      loans: "LOAN",
    }
    const currentMax =
      Math.max(
        0,
        ...transactions
          .filter(t => t.channel === channel)
          .map(t => {
            const parts = t.id.split("-")
            const n = parseInt(parts[parts.length - 1], 10)
            return isNaN(n) ? 0 : n
          })
      ) + 1
    const id = `${prefix[channel]}-${String(currentMax).padStart(channel === "loans" ? 3 : 3, "0")}`

    const newTx: Tx = {
      id,
      type: addForm.type as Tx["type"],
      description: addForm.description,
      amount: Number(addForm.amount || 0),
      date: addForm.date,
      category: addForm.category || (addForm.type === "Credit" ? "Income" : "Expenses"),
      status: "Completed",
      account,
      channel,
      reference: addForm.reference || (channel === "loans" ? id.split("-").slice(0, 2).join("-") : undefined),
    }

    setTransactions(prev => [newTx, ...prev])

    // If it's a loan transaction, initialize meta if not present
    if (channel === "loans") {
      const key = newTx.reference || newTx.id
      setLoanMeta(prev => {
        if (prev[key]) return prev
        return {
          ...prev,
          [key]: {
            name: addForm.description || "Loan",
            // If credit, treat as principal if principal not set
            principal: newTx.type === "Credit" ? newTx.amount : undefined,
            emi: 0,
            nextDueDate: new Date(new Date(addForm.date).getTime() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
            status: "Active",
          },
        }
      })
      setTxChannel("loans")
    }

    setIsAddOpen(false)
    resetAddForm()
  }

  // Channel Tabs state
  const [txChannel, setTxChannel] = useState<Tx["channel"]>("cash")

  // Helper: filtered rows by active channel + search + type filter
  const filteredByChannel = (ch: Tx["channel"]) => {
    const term = searchTerm.trim().toLowerCase()
    return transactions.filter(t => {
      if (t.channel !== ch) return false
      const typeOk = filterType === "all" || (filterType === "income" ? t.type === "Credit" : t.type === "Debit")
      const termOk = !term || `${t.id} ${t.description} ${t.account}`.toLowerCase().includes(term)
      return typeOk && termOk
    })
  }

  // Loans derivation from transactions + meta
  type LoanCard = {
    key: string
    name: string
    loanId: string
    principal: number
    outstanding: number
    emi: number
    nextDueDate?: string
    status: "Active" | "Closed"
  }
  const loansList: LoanCard[] = Object.entries(
    transactions
      .filter(t => t.channel === "loans")
      .reduce<Record<string, { credits: number; debits: number; anyRef: string; nameGuess: string }>>((acc, t) => {
        const key = t.reference || t.id
        if (!acc[key]) acc[key] = { credits: 0, debits: 0, anyRef: key, nameGuess: t.description || "Loan" }
        if (t.type === "Credit") acc[key].credits += t.amount
        else acc[key].debits += t.amount
        return acc
      }, {})
  ).map(([key, agg]) => {
    const meta = loanMeta[key]
    const principal = meta?.principal ?? agg.credits
    const paid = agg.debits
    const outstanding = Math.max(principal - paid, 0)
    return {
      key,
      name: meta?.name || agg.nameGuess || "Loan",
      loanId: key,
      principal,
      outstanding,
      emi: meta?.emi ?? 0,
      nextDueDate: meta?.nextDueDate,
      status: meta?.status ?? "Active",
    }
  })

  // Loans actions: statement export + update EMI dialog
  const handleLoanStatement = (key: string) => {
    const rows = transactions.filter(t => t.channel === "loans" && (t.reference || t.id) === key)
    const meta = loanMeta[key]
    const content = [
      `Loan Statement - ${meta?.name || key}`,
      `Loan ID: ${key}`,
      `Principal: ₹${(meta?.principal ?? rows.filter(r => r.type==='Credit').reduce((s,r)=>s+r.amount,0)).toLocaleString()}`,
      `EMI: ₹${(meta?.emi ?? 0).toLocaleString()}`,
      `Next Due: ${meta?.nextDueDate || "-"}`,
      ``,
      `Date,Type,Amount,Description,Status`,
      ...rows.map(r => `${r.date},${r.type},₹${r.amount.toLocaleString()},${r.description},${r.status}`)
    ].join("\n")
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `loan-statement-${key}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  const [emiDialogKey, setEmiDialogKey] = useState<string | null>(null)
  const [emiForm, setEmiForm] = useState<{ name: string; principal: number; emi: number; nextDueDate: string }>({
    name: "",
    principal: 0,
    emi: 0,
    nextDueDate: new Date().toISOString().slice(0, 10),
  })
  const openEmiDialog = (loan: LoanCard) => {
    setEmiDialogKey(loan.key)
    setEmiForm({
      name: loan.name,
      principal: loan.principal,
      emi: loan.emi,
      nextDueDate: loan.nextDueDate || new Date().toISOString().slice(0, 10),
    })
  }
  const saveEmiDialog = () => {
    if (!emiDialogKey) return
    setLoanMeta(prev => ({
      ...prev,
      [emiDialogKey]: {
        ...(prev[emiDialogKey] || { name: emiForm.name }),
        name: emiForm.name,
        principal: Number(emiForm.principal || 0),
        emi: Number(emiForm.emi || 0),
        nextDueDate: emiForm.nextDueDate,
        status: "Active",
      },
    }))
    setEmiDialogKey(null)
  }

  // Helper function to render transaction table
  const renderTable = (txs: Tx[]) => (
    <div className="rounded-xl border border-gray-200 overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-50">
            <TableHead className="text-left font-semibold">Transaction ID</TableHead>
            <TableHead className="text-left font-semibold">Type</TableHead>
            <TableHead className="text-left font-semibold">Description</TableHead>
            <TableHead className="text-left font-semibold">Amount</TableHead>
            <TableHead className="text-left font-semibold">Date</TableHead>
            <TableHead className="text-left font-semibold">Status</TableHead>
            <TableHead className="text-center font-semibold">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {txs.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-center text-gray-500 py-8">
                No transactions found
              </TableCell>
            </TableRow>
          ) : (
            txs.map((tx) => (
              <TableRow key={tx.id} className="hover:bg-gray-50/50">
                <TableCell className="font-medium text-blue-600">{tx.id}</TableCell>
                <TableCell>
                  <Badge className={tx.type === "Credit" ? "bg-green-100 text-green-700 border-green-200" : "bg-red-100 text-red-700 border-red-200"}>
                    {tx.type === "Credit" ? (
                      <ArrowUpRight className="w-3 h-3 mr-1" />
                    ) : (
                      <ArrowDownLeft className="w-3 h-3 mr-1" />
                    )}
                    {tx.type}
                  </Badge>
                </TableCell>
                <TableCell className="max-w-xs truncate">{tx.description}</TableCell>
                <TableCell className="font-semibold">₹{tx.amount.toLocaleString()}</TableCell>
                <TableCell className="text-gray-600">{tx.date}</TableCell>
                <TableCell>
                  <Badge className={
                    tx.status === "Completed" ? "bg-green-100 text-green-700 border-green-200" :
                    tx.status === "Pending" ? "bg-yellow-100 text-yellow-700 border-yellow-200" :
                    "bg-red-100 text-red-700 border-red-200"
                  }>
                    {tx.status === "Completed" && <CheckCircle className="w-3 h-3 mr-1" />}
                    {tx.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleView(tx)}>
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleEdit(tx)}>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDownloadReceipt(tx)}>
                        <Download className="mr-2 h-4 w-4" />
                        Download Receipt
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDelete(tx)} className="text-red-600">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )

  return (
    <div className={`min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
      {/* Animated Background -> expenses palette */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50" />
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/10 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-purple-500/10 rounded-full animate-bounce" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-40 left-1/4 w-12 h-12 bg-green-500/10 rounded-full animate-bounce" style={{ animationDelay: '3s' }}></div>
      </div>

      {/* Container (match Expenses) */}
      <div className={`relative mx-auto max-w-7xl p-6 space-y-6 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
        {/* Header -> blue/purple gradient like Expenses, with badges under title */}
        <div className="relative overflow-hidden rounded-3xl shadow-2xl transition-all duration-1000">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600"></div>
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative px-8 py-6 text-white">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              {/* Left block with title + subtitle + badges (like Expenses) */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-2xl backdrop-blur-sm">
                    <Banknote className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                      Transactions
                    </h1>
                    <p className="text-blue-100 mt-1">Monitor all your financial transactions</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 mt-2">
                  <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm px-4 py-2">
                    {transactions.length} Total
                  </Badge>
                  <Badge className="bg-emerald-500/20 text-emerald-100 border-emerald-300/30 backdrop-blur-sm px-4 py-2">
                    Pending: {transactions.filter(t => t.status === 'Pending').length}
                  </Badge>
                </div>
              </div>

              {/* Right actions -> keep only Add Transaction (search lives in the card below) */}
              <div className="flex items-center gap-3">
                <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-6 py-3 rounded-2xl shadow-lg transition-all">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Transaction
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-3xl bg-white">
                    <DialogHeader>
                      <DialogTitle className="text-2xl">Add New Transaction</DialogTitle>
                      <DialogDescription>Record a new financial transaction</DialogDescription>
                    </DialogHeader>

                    {/* Form as per the image */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                      {/* Transaction Type */}
                      <div className="md:col-span-6">
                        <Label className="text-sm">Transaction Type *</Label>
                        <Select value={addForm.type} onValueChange={(v: "Credit" | "Debit") => setAddForm({ ...addForm, type: v })}>
                          <SelectTrigger className="h-11 rounded-xl">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Credit">Credit (Income)</SelectItem>
                            <SelectItem value="Debit">Debit (Expense)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      {/* Mode */}
                      <div className="md:col-span-6">
                        <Label className="text-sm">Mode *</Label>
                        <Select value={addForm.mode} onValueChange={(v: any) => setAddForm({ ...addForm, mode: v })}>
                          <SelectTrigger className="h-11 rounded-xl">
                            <SelectValue placeholder="Select mode" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Cash">Cash</SelectItem>
                            <SelectItem value="Bank">Bank</SelectItem>
                            <SelectItem value="UPI">UPI</SelectItem>
                            <SelectItem value="Cheque">Cheque</SelectItem>
                            <SelectItem value="Loans">Loans</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Amount */}
                      <div className="md:col-span-6">
                        <Label className="text-sm">Amount *</Label>
                        <Input
                          type="number"
                          step="0.01"
                          placeholder="0.00"
                          value={addForm.amount}
                          onChange={e => setAddForm({ ...addForm, amount: parseFloat(e.target.value || "0") })}
                          className="h-11"
                        />
                      </div>
                      {/* Date */}
                      <div className="md:col-span-6">
                        <Label className="text-sm">Date *</Label>
                        <Input
                          type="date"
                          value={addForm.date}
                          onChange={e => setAddForm({ ...addForm, date: e.target.value })}
                          className="h-11"
                        />
                      </div>

                      {/* Description */}
                      <div className="md:col-span-12">
                        <Label className="text-sm">Description *</Label>
                        <Input
                          placeholder="Enter transaction description"
                          value={addForm.description}
                          onChange={e => setAddForm({ ...addForm, description: e.target.value })}
                          className="h-11"
                        />
                      </div>

                      {/* Reference Number */}
                      <div className="md:col-span-6">
                        <Label className="text-sm">Reference Number</Label>
                        <Input
                          placeholder="Transaction reference"
                          value={addForm.reference}
                          onChange={e => setAddForm({ ...addForm, reference: e.target.value })}
                          className="h-11"
                        />
                      </div>
                      {/* Category */}
                      <div className="md:col-span-6">
                        <Label className="text-sm">Category</Label>
                        <Select value={addForm.category} onValueChange={(v: string) => setAddForm({ ...addForm, category: v })}>
                          <SelectTrigger className="h-11 rounded-xl">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Income">Income</SelectItem>
                            <SelectItem value="Expenses">Expenses</SelectItem>
                            <SelectItem value="Software">Software</SelectItem>
                            <SelectItem value="Travel">Travel</SelectItem>
                            <SelectItem value="Marketing">Marketing</SelectItem>
                            <SelectItem value="Utilities">Utilities</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Notes */}
                      <div className="md:col-span-12">
                        <Label className="text-sm">Notes</Label>
                        <Textarea
                          placeholder="Additional notes..."
                          value={addForm.notes}
                          onChange={e => setAddForm({ ...addForm, notes: e.target.value })}
                          rows={4}
                        />
                      </div>
                    </div>

                    <DialogFooter className="mt-2">
                      <Button variant="outline" onClick={() => { setIsAddOpen(false); resetAddForm(); }}>
                        Cancel
                      </Button>
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleSaveTransaction}>
                        Save Transaction
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards -> match screenshot (Inflow, Outflow, Net Balance, Pending Cheques) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-white border border-gray-200 rounded-2xl">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Inflow</p>
                  <p className="text-2xl font-bold text-green-600">₹{totalInflow.toLocaleString()}</p>
                  <p className="text-xs text-green-600 mt-1">This month</p>
                </div>
                <TrendingUp className="w-5 h-5 text-green-500 opacity-70" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white border border-gray-200 rounded-2xl">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Outflow</p>
                  <p className="text-2xl font-bold text-red-600">₹{totalOutflow.toLocaleString()}</p>
                  <p className="text-xs text-red-600 mt-1">This month</p>
                </div>
                <TrendingDown className="w-5 h-5 text-red-500 opacity-70" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white border border-gray-200 rounded-2xl">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600">Net Balance</p>
                  <p className="text-2xl font-bold text-blue-600">₹{netBalance.toLocaleString()}</p>
                  <p className="text-xs text-blue-600 mt-1">Current balance</p>
                </div>
                <DollarSign className="w-5 h-5 text-blue-500 opacity-70" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white border border-gray-200 rounded-2xl">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending Cheques</p>
                  <p className="text-2xl font-bold text-orange-600">{pendingCheques}</p>
                  <p className="text-xs text-orange-600 mt-1">Awaiting clearance</p>
                </div>
                <Clock className="w-5 h-5 text-orange-500 opacity-70" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter -> white card like Expenses (kept) */}
        <Card className={`bg-white/90 backdrop-blur-sm border-0 shadow-lg rounded-2xl transition-all duration-1000`} style={{ transitionDelay: '400ms' }}>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input id="search-transactions" placeholder="Search transactions..." className="pl-10 bg-white border-gray-200 rounded-xl h-12 text-gray-900" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
              </div>
              <div className="flex gap-3">
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-40 rounded-xl border-gray-200 h-12">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="income">Income</SelectItem>
                    <SelectItem value="expenses">Expenses</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" className="rounded-xl border-gray-200 hover:bg-gray-50 h-12">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Transactions with channel tabs; render Loans as cards, others as table */}
        <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg rounded-2xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl text-gray-900">Transactions</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Tabs value={txChannel} onValueChange={(v) => setTxChannel(v as Tx["channel"])} className="space-y-4">
              <TabsList className="bg-gray-100/70 backdrop-blur-sm rounded-xl p-1">
                <TabsTrigger value="cash" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
                  <Wallet className="w-4 h-4 mr-2" /> Cash
                </TabsTrigger>
                <TabsTrigger value="bank" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
                  <Landmark className="w-4 h-4 mr-2" /> Bank
                </TabsTrigger>
                <TabsTrigger value="upi" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
                  <Smartphone className="w-4 h-4 mr-2" /> UPI
                </TabsTrigger>
                <TabsTrigger value="cheque" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
                  <ScrollText className="w-4 h-4 mr-2" /> Cheque
                </TabsTrigger>
                <TabsTrigger value="loans" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
                  <CreditCard className="w-4 h-4 mr-2" /> Loans
                </TabsTrigger>
              </TabsList>

              {/* One content per channel to keep height stable and match the image */}
              <TabsContent value="cash">
                {renderTable(filteredByChannel("cash"))}
              </TabsContent>
              <TabsContent value="bank">
                {renderTable(filteredByChannel("bank"))}
              </TabsContent>
              <TabsContent value="upi">
                {renderTable(filteredByChannel("upi"))}
              </TabsContent>
              <TabsContent value="cheque">
                {renderTable(filteredByChannel("cheque"))}
              </TabsContent>

              {/* Loans -> card list layout per screenshot */}
              <TabsContent value="loans">
                <div className="space-y-4">
                  {loansList.length === 0 && (
                    <div className="text-sm text-gray-600">No loans found. Add a transaction in “Loans” mode to create one.</div>
                  )}
                  {loansList.map((loan) => (
                    <div key={loan.key} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{loan.name}</h3>
                          <p className="text-sm text-gray-500">Loan ID: {loan.loanId}</p>
                        </div>
                        <Badge className="bg-blue-100 text-blue-700 border border-blue-200 rounded-full">Active</Badge>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mt-4">
                        <div>
                          <p className="text-xs text-gray-500">Principal Amount</p>
                          <p className="text-base font-semibold text-gray-900">₹{loan.principal.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Outstanding Balance</p>
                          <p className="text-base font-semibold text-orange-600">₹{loan.outstanding.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Monthly EMI</p>
                          <p className="text-base font-semibold text-gray-900">₹{loan.emi.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Next Due Date</p>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-gray-600" />
                            <p className="text-base font-semibold text-gray-900">{loan.nextDueDate || "-"}</p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-3">
                        <Button variant="outline" className="border-gray-300" onClick={() => handleLoanStatement(loan.key)}>
                          <Download className="w-4 h-4 mr-2" />
                          Statement
                        </Button>
                        <Button variant="outline" className="border-gray-300" onClick={() => openEmiDialog(loan)}>
                          <Edit className="w-4 h-4 mr-2" />
                          Update EMI
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Update EMI Dialog */}
        <Dialog open={!!emiDialogKey} onOpenChange={(o) => !o && setEmiDialogKey(null)}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Update Loan Details</DialogTitle>
              <DialogDescription>Adjust principal, EMI, or next due date.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-3">
              <div>
                <Label className="text-sm">Loan Name</Label>
                <Input value={emiForm.name} onChange={e => setEmiForm({ ...emiForm, name: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-sm">Principal Amount</Label>
                  <Input type="number" value={emiForm.principal} onChange={e => setEmiForm({ ...emiForm, principal: Number(e.target.value || 0) })} />
                </div>
                <div>
                  <Label className="text-sm">Monthly EMI</Label>
                  <Input type="number" value={emiForm.emi} onChange={e => setEmiForm({ ...emiForm, emi: Number(e.target.value || 0) })} />
                </div>
              </div>
              <div>
                <Label className="text-sm">Next Due Date</Label>
                <Input type="date" value={emiForm.nextDueDate} onChange={e => setEmiForm({ ...emiForm, nextDueDate: e.target.value })} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEmiDialogKey(null)}>Cancel</Button>
              <Button onClick={saveEmiDialog}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* View Dialog */}
        <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Transaction Details</DialogTitle>
              <DialogDescription>{selectedTx?.id}</DialogDescription>
            </DialogHeader>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-600">Type</span><span className="font-medium">{selectedTx?.type}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Description</span><span className="font-medium">{selectedTx?.description}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Category</span><span className="font-medium">{selectedTx?.category}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Account</span><span className="font-medium">{selectedTx?.account}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Amount</span><span className="font-medium">₹{selectedTx?.amount.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Date</span><span className="font-medium">{selectedTx?.date}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Status</span><span className="font-medium">{selectedTx?.status}</span></div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsViewOpen(false)}>Close</Button>
              {selectedTx && (
                <Button onClick={() => selectedTx && handleDownloadReceipt(selectedTx)}>
                  <Download className="w-4 h-4 mr-2" />
                  Download Receipt
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit Transaction</DialogTitle>
              <DialogDescription>Update transaction details and save.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-2">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-type">Type</Label>
                  <Select value={editForm.type} onValueChange={(v: Tx["type"]) => setEditForm({ ...editForm, type: v })}>
                    <SelectTrigger id="edit-type"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Credit">Credit</SelectItem>
                      <SelectItem value="Debit">Debit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="edit-amount">Amount</Label>
                  <Input id="edit-amount" type="number" value={editForm.amount} onChange={e => setEditForm({ ...editForm, amount: Number(e.target.value || 0) })} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-category">Category</Label>
                  <Input id="edit-category" value={editForm.category} onChange={e => setEditForm({ ...editForm, category: e.target.value })} />
                </div>
                <div>
                  <Label htmlFor="edit-date">Date</Label>
                  <Input id="edit-date" type="date" value={editForm.date} onChange={e => setEditForm({ ...editForm, date: e.target.value })} />
                </div>
              </div>
              <div>
                <Label htmlFor="edit-description">Description</Label>
                <Input id="edit-description" value={editForm.description} onChange={e => setEditForm({ ...editForm, description: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-account">Account</Label>
                  <Input id="edit-account" value={editForm.account} onChange={e => setEditForm({ ...editForm, account: e.target.value })} />
                </div>
                <div>
                  <Label htmlFor="edit-status">Status</Label>
                  <Select value={editForm.status} onValueChange={(v: Tx["status"]) => setEditForm({ ...editForm, status: v })}>
                    <SelectTrigger id="edit-status"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Completed">Completed</SelectItem>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="Failed">Failed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditOpen(false)}>Cancel</Button>
              <Button onClick={saveEdit}>Save Changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Dialog */}
        <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Delete Transaction</DialogTitle>
              <DialogDescription>
                Are you sure you want to delete {selectedTx?.id}? This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDeleteOpen(false)}>Cancel</Button>
              <Button className="bg-red-600 hover:bg-red-700 text-white" onClick={confirmDelete}>Delete</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
