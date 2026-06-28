'use client';
import {useState} from "react";
import {db} from "@/db/database";
import {generateUUID} from "@/app/utils/uuid";
import { useLiveQuery } from "dexie-react-hooks";


export default function Home() {

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [hourlyRate, setHourlyRate] = useState(0);

  const customers = useLiveQuery(() => db.customers.toArray()) || [];
  const serviceLogs = useLiveQuery(() => db.service_logs.toArray()) || [];

  const [selectedCustomerId, setSelectedCustomerId] = useState("");
  const [hoursWorked, setHoursWorked] = useState("");
  const [serviceDate, setServiceDate] = useState("");

  const handleAddCustomer = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!customerName || !customerEmail || !customerAddress || hourlyRate <= 0) {
      alert("Please fill in all fields correctly.");
      return;
    }

    // Here you would typically send the data to your backend or database
    console.log("Adding customer:", {
      name: customerName,
      email: customerEmail,
      address: customerAddress,
      hourlyRate: hourlyRate
    });

    db.customers.add({
      id: generateUUID(),
      name: customerName,
      email: customerEmail,
      address: customerAddress,
      hourlyRate: hourlyRate,
      createdAt: new Date(),
      updatedAt: new Date()
    })
    
    setCustomerName("");
    setCustomerEmail("");
    setCustomerAddress("");
    setHourlyRate(0);
  }

  const handleAddLog = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!selectedCustomerId || !hoursWorked || !serviceDate) {
      alert("Please fill in all fields correctly.");
      return;
    }

    // Here you would typically send the data to your backend or database
    console.log("Logging service hours:", {
      customerId: selectedCustomerId,
      hoursWorked: hoursWorked,
      date: serviceDate
    });
    
    db.service_logs.add({
      id: generateUUID(),
      customerId: selectedCustomerId,
      hoursWorked: parseFloat(hoursWorked),
      date: serviceDate,
      isSynced: false,
      createdAt: new Date(),
      updatedAt: new Date()
    });

    setSelectedCustomerId("");
    setHoursWorked("");
    setServiceDate("");
  }
  
  return (
    <main className="max-w-md mx-auto p-4 bg-gray-50 min-h-screen font-sans">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Welcome to the Services PWA!</h1>

      {/* Section CRUD Client */}
      <section className="bg-white p-4 rounded-xl shadow-sm mb-6 border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-700 mb-3">CRUD Client</h2>
        <form className="space-y-3" onSubmit={handleAddCustomer}>
          <div>
            <label htmlFor="name" className="block text-gray-600 mb-1">Name</label>
            <input type="text" 
            id="name" 
            name="name" 
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            required 
            className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label htmlFor="email" className="block text-gray-600 mb-1">Email</label>
            <input type="email" 
            id="email" 
            name="email" 
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            required 
            className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label htmlFor="address" className="block text-gray-600 mb-1">Address</label>
            <input type="text" 
            id="address" 
            name="address" 
            value={customerAddress}
            onChange={(e) => setCustomerAddress(e.target.value)}
            required 
            className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label htmlFor="hourlyRate" className="block text-gray-600 mb-1">Hourly Rate</label>
            <input type="number" 
            id="hourlyRate" 
            name="hourlyRate" 
            value={hourlyRate}
            onChange={(e) => setHourlyRate(parseFloat(e.target.value))}
            required 
            className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 transition-colors">Add Customer</button>
        </form>
      </section>

      {/* Seção 2: Lançar Serviço Realizado */}
      <section className="bg-white p-4 rounded-xl shadow-sm mb-6 border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-700 mb-3">Log Service Hours</h2>
        <form onSubmit={handleAddLog} className="space-y-3">
          <select
            value={selectedCustomerId}
            onChange={(e) => setSelectedCustomerId(e.target.value)}
            className="w-full p-2 border border-gray-200 rounded-lg text-gray-800 bg-white"
          >
            <option value="">Select Client</option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>{c.name} (£{c.hourlyRate}/hr)</option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Hours Worked"
            value={hoursWorked}
            onChange={(e) => setHoursWorked(e.target.value)}
            className="w-full p-2 border border-gray-200 rounded-lg text-gray-800"
          />
          <input
            type="date"
            value={serviceDate}
            onChange={(e) => setServiceDate(e.target.value)}
            className="w-full p-2 border border-gray-200 rounded-lg text-gray-800"
          />
          <button type="submit" className="w-full bg-green-600 text-white p-2 rounded-lg font-medium hover:bg-green-700">
            Log Hours
          </button>
        </form>
      </section>

      {/* Seção 3: Visualização dos Dados Locais (Reativo) */}
      <section className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-700 mb-3">Local Sync Queue ({serviceLogs.filter(l => l.isSynced === false).length})</h2>
        <div className="space-y-2">
          {serviceLogs.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-2">No services logged yet.</p>
          ) : (
            serviceLogs.map((log) => {
              const client = customers.find((c) => c.id === log.customerId);
              return (
                <div key={log.id} className="p-3 bg-gray-50 rounded-lg flex justify-between items-center border border-gray-100">
                  <div>
                    <p className="font-medium text-gray-800 text-sm">{client?.name || 'Unknown Client'}</p>
                    <p className="text-xs text-gray-500">{log.date} • {log.hoursWorked} hrs</p>
                  </div>
                  <span className="text-xs font-semibold px-2 py-1 rounded bg-amber-100 text-amber-800">
                    Offline
                  </span>
                </div>
              );
            })
          )}
        </div>
      </section>
    </main>
  );
}
