import React, { useEffect, useState } from "react";
import { apiDelete, apiGet } from "../utils/api";
import InvoiceTable from "./InvoiceTable";
import InvoiceFilter from "./InvoiceFilter";

const InvoiceIndex = () => {
  const [invoices, setInvoices] = useState([]);
  const [persons, setPersons] = useState([]);

  const deleteInvoice = async (id) => {
    try {
      await apiDelete(`/api/invoices/${id}`);
      setInvoices((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      console.error("Chyba při mazání faktury:", error);
      alert("Došlo k chybě při mazání faktury.");
    }
  };

  const fetchInvoices = (filters = {}) => {
    const mappedFilters = {
      ...filters,
      invoice_number: filters.invoiceNumber,
    };
    delete mappedFilters.invoiceNumber;

    const query = Object.entries(mappedFilters)
      .filter(([_, v]) => v !== "" && v !== undefined && v !== null)
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
      .join("&");

    const url = query ? `/api/invoices?${query}` : "/api/invoices";

    apiGet(url)
      .then((data) => setInvoices(data))
      .catch((error) => {
        console.error("Chyba při načítání faktur:", error);
        alert("Došlo k chybě při načítání faktur.");
      });
  };

  useEffect(() => {
    apiGet("/api/persons")
      .then(setPersons)
      .catch((error) => {
        console.error("Chyba při načítání osob:", error);
        alert("Došlo k chybě při načítání osob.");
      });
  }, []);

  useEffect(() => {
    fetchInvoices();
  }, []);

  return (
    <div>
      <h1>Seznam faktur</h1>
      <InvoiceFilter onFilter={fetchInvoices} persons={persons} />
      <InvoiceTable
        deleteInvoice={deleteInvoice}
        items={invoices}
        label="Počet faktur:"
      />
    </div>
  );
};

export default InvoiceIndex;
