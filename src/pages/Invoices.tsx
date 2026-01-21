import { useState, useRef, useEffect } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Send,
  FileText,
  Upload,
  Check,
  X,
  AlertTriangle,
  Clock,
  MessageCircle,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

/* ================= TYPES (MATCH MONGODB) ================= */

interface InvoiceItem {
  _id: string;
  name: string;
  quantity: number;
  price: number;
}

interface Invoice {
  _id: string;
  dealerName: string;
  date: string;
  total: number;
  status: "pending" | "approved" | "rejected" | "error";
  items: InvoiceItem[];
}

interface ChatMessage {
  id: string;
  sender: string;
  senderLogo: string;
  content: string;
  timestamp: Date;
  type: "text" | "invoice";
  invoiceId?: string;
}

/* ================= OCR (SIMULATED) ================= */

const applyOCR = async (file: File) => {
  return {
    dealerName: "Raju Electronics",
    date: "2026-01-19",
    items: [{ name: "Laptop", quantity: 5, price: 50000 }],
    total: "₹2,50,000",
  };
};

/* ================= COMPONENT ================= */

const Invoices = () => {
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState<"invoices" | "chat">("invoices");
  const [selectedDealer] = useState("raju");
  const [chatInput, setChatInput] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  /* ================= FETCH INVOICES FROM DB ================= */

 useEffect(() => {
  const loadInvoices = async () => {
    try {
      const res = await fetch("http://10.36.112.237:5000/api/invoices");
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      setInvoices(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Invoice fetch failed", err);
      setInvoices([]);
    }
  };

  loadInvoices();
}, []);


  /* ================= STATUS BADGE ================= */

  const getStatusBadge = (status: Invoice["status"]) => {
    const map = {
      pending: { icon: Clock, text: "Pending", cls: "text-accent" },
      approved: { icon: Check, text: "Approved", cls: "text-green-600" },
      rejected: { icon: X, text: "Rejected", cls: "text-red-600" },
      error: { icon: AlertTriangle, text: "Error", cls: "text-orange-600" },
    };
    const Icon = map[status].icon;
    return (
      <Badge variant="outline" className={`flex gap-1 ${map[status].cls}`}>
        <Icon className="w-3 h-3" /> {map[status].text}
      </Badge>
    );
  };

  /* ================= SEND MESSAGE / INVOICE ================= */

const handleSendMessage = async () => {
  if (!selectedFile) return;

  const formData = new FormData();
  formData.append("file", selectedFile);

  const res = await fetch("http://10.36.112.237:5000/api/invoices/upload", {
    method: "POST",
    body: formData,
  });

  const savedInvoice = await res.json();

  setInvoices((prev) => [
    savedInvoice,
    ...(Array.isArray(prev) ? prev : []),
  ]);

  setSelectedFile(null);

  toast({
    title: "Invoice received",
    description: "OCR applied successfully",
  });
};

  /* ================= APPROVE / REJECT ================= */

const handleApprove = async (id: string) => {
  const res = await fetch(
    `http://10.36.112.237:5000/api/invoices/approve/${id}`,
    { method: "POST" }
  );

  const updated = await res.json();

  setInvoices((prev) =>
    prev.map((inv) => (inv._id === updated._id ? updated : inv))
  );

  toast({
    title: "Approved",
    description: "Inventory updated",
  });
};


const handleReject = async (id: string) => {
  const res = await fetch(
    `http://10.36.112.237:5000/api/invoices/reject/${id}`,
    { method: "POST" }
  );

  const updated = await res.json();

  setInvoices((prev) =>
    prev.map((inv) => (inv._id === updated._id ? updated : inv))
  );

  toast({ title: "Invoice rejected" });
};


  /* ================= UI ================= */

  return (
    <DashboardLayout activeTab="invoices">
      <div className="h-[calc(100vh-140px)] flex flex-col">
        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab("invoices")}
            className={`px-6 py-3 rounded-xl font-semibold ${
              activeTab === "invoices"
                ? "bg-primary text-primary-foreground"
                : "bg-card"
            }`}
          >
            <FileText className="inline w-5 h-5 mr-2" />
            Invoices
          </button>
          <button
            onClick={() => setActiveTab("chat")}
            className={`px-6 py-3 rounded-xl font-semibold ${
              activeTab === "chat"
                ? "bg-primary text-primary-foreground"
                : "bg-card"
            }`}
          >
            <MessageCircle className="inline w-5 h-5 mr-2" />
            Dealer Chat
          </button>
        </div>

        {activeTab === "invoices" ? (
          <Card className="flex-1 overflow-hidden">
            <CardHeader>
              <CardTitle>Received Invoices</CardTitle>
            </CardHeader>
            <CardContent className="p-0 divide-y">
              {Array.isArray(invoices) && invoices.map((inv) => (
                <div key={inv._id} className="p-6 flex gap-6 items-start">
                  <div className="w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center font-bold">
                    {inv.dealerName.slice(0, 2).toUpperCase()}
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold">{inv.dealerName}</h3>
                    <p className="text-sm text-muted-foreground">
                      {inv._id} • {inv.items.length} items • {inv.date}
                    </p>

                    <div className="mt-2 space-y-1">
                      {Array.isArray(inv.items) && inv.items.map((item) => (
                        <div
                          key={item._id}
                          className="text-sm text-muted-foreground flex justify-between"
                        >
                          <span>{item.name}</span>
                          <span>
                            {item.quantity} × ₹{item.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="text-xl font-bold">
                      {typeof inv.total === "number"
    ? `₹${inv.total.toLocaleString()}`
    : "Total not detected"}
                  </div>

                  {getStatusBadge(inv.status)}

                  {inv.status === "pending" && (
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => handleApprove(inv._id)}>
                        <Check className="w-4 h-4 mr-1" />
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleReject(inv._id)}
                      >
                        <X className="w-4 h-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        ) : (
          <Card className="flex-1 flex flex-col">
            <CardHeader>
              <CardTitle>Raju Electronics</CardTitle>
            </CardHeader>

            <CardContent className="flex-1 space-y-4 overflow-y-auto">
              {chatMessages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${
                    m.sender === "You" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div className="rounded-xl px-4 py-3 bg-muted">
                    {m.type === "invoice" ? (
                      <div className="flex gap-2 items-center">
                        <FileText className="w-4 h-4" />
                        {m.content}
                      </div>
                    ) : (
                      m.content
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </CardContent>

            <div className="p-4 border-t flex gap-3">
              <Input
                type="file"
                accept="application/pdf,image/*"
                onChange={(e) =>
                  e.target.files && setSelectedFile(e.target.files[0])
                }
              />
              <Input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type a message..."
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              />
              <Button onClick={handleSendMessage}>
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Invoices;
