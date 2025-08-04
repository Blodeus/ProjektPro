import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { apiGet, apiPost, apiPut } from "../utils/api";

import InputField from "../components/InputField";
import InputSelect from "../components/InputSelect";
import FlashMessage from "../components/FlashMessage";

const InvoiceForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [invoice, setInvoice] = useState({
    invoiceNumber: "",
    seller: "",
    buyer: "",
    issued: "",
    dueDate: "",
    product: "",
    price: "",
    vat: "",
    note: "",
  });
  const [sentState, setSent] = useState(false);
  const [successState, setSuccess] = useState(false);
  const [errorState, setError] = useState(null);

  const [persons, setPersons] = useState([]);

  useEffect(() => {
    apiGet("/api/persons").then((data) => {
      setPersons(data);
      setInvoice((prev) => ({
        ...prev,
        seller: prev.seller || (data.length > 0 ? data[0]._id : ""),
        buyer: prev.buyer || (data.length > 0 ? data[0]._id : ""),
      }));
    });
  }, []);

  useEffect(() => {
    if (id) {
      apiGet("/api/invoices/" + id).then((data) => setInvoice(data));
    }
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Kontrola, že seller a buyer jsou vyplněné (ne prázdné stringy)
    if (!invoice.seller || !invoice.buyer) {
      setError("Musíte vybrat prodávajícího i kupujícího.");
      return;
    }

    // Validace číselných polí (invoiceNumber, price, vat)
    if (
      invoice.invoiceNumber === "" ||
      isNaN(invoice.invoiceNumber) ||
      invoice.price === "" ||
      isNaN(invoice.price) ||
      invoice.vat === "" ||
      isNaN(invoice.vat)
    ) {
      setError("Číslo faktury, cena a DPH musí být platná čísla.");
      return;
    }

    (id
      ? apiPut("/api/invoices/" + id + "/", invoice)
      : apiPost("/api/invoices/", invoice)
    )
      .then(() => {
        setSent(true);
        setSuccess(true);
        navigate("/invoices");
      })
      .catch((error) => {
        console.log(error.message);
        setError(error.message);
        setSent(true);
        setSuccess(false);
      });
  };

  const sent = sentState;
  const success = successState;

  return (
    <div>
      <h1>{id ? "Upravit" : "Vytvořit"} fakturu</h1>
      <hr />
      {errorState ? <div className="alert alert-danger">{errorState}</div> : null}
      {sent && (
        <FlashMessage
          theme={success ? "success" : ""}
          text={success ? "Uložení faktury proběhlo úspěšně." : ""}
        />
      )}
      <form onSubmit={handleSubmit}>
        <InputField
          required={true}
          type="number"
          name="invoiceNumber"
          min="1"
          label="Číslo faktury"
          prompt="Zadejte celé číslo"
          value={invoice.invoiceNumber}
          handleChange={(e) => {
            const val = e.target.value;
            setInvoice({
              ...invoice,
              invoiceNumber: val === "" ? "" : parseInt(val, 10),
            });
          }}
        />

        <InputSelect
          label="Prodávající"
          name="seller"
          items={persons}
          value={invoice.seller}
          handleChange={(e) => {
            setInvoice({ ...invoice, seller: e.target.value });
          }}
          prompt="vyberte prodávajícího"
          required={true}
        />

        <InputSelect
          label="Kupující"
          name="buyer"
          items={persons}
          value={invoice.buyer}
          handleChange={(e) => {
            setInvoice({ ...invoice, buyer: e.target.value });
          }}
          prompt="vyberte kupujícího"
          required={true}
        />

        <InputField
          required={true}
          type="date"
          name="issued"
          label="Datum vystavení"
          prompt="Zadejte datum vystavení"
          value={invoice.issued}
          handleChange={(e) => {
            setInvoice({ ...invoice, issued: e.target.value });
          }}
        />

        <InputField
          required={true}
          type="date"
          name="dueDate"
          label="Datum splatnosti"
          prompt="Zadejte datum splatnosti"
          value={invoice.dueDate}
          handleChange={(e) => {
            setInvoice({ ...invoice, dueDate: e.target.value });
          }}
        />

        <InputField
          required={true}
          type="text"
          name="product"
          min="1"
          label="Produkt"
          prompt="Zadejte název produktu"
          value={invoice.product}
          handleChange={(e) => {
            setInvoice({ ...invoice, product: e.target.value });
          }}
        />

        <InputField
          required={true}
          type="number"
          name="price"
          min="0"
          label="Cena"
          prompt="Zadejte cenu"
          value={invoice.price}
          handleChange={(e) => {
            const val = e.target.value;
            setInvoice({
              ...invoice,
              price: val === "" ? "" : parseInt(val, 10),
            });
          }}
        />

        <InputField
          required={true}
          type="number"
          name="vat"
          min="0"
          label="DPH"
          prompt="Zadejte hodnotu DPH"
          value={invoice.vat}
          handleChange={(e) => {
            const val = e.target.value;
            setInvoice({
              ...invoice,
              vat: val === "" ? "" : parseInt(val, 10),
            });
          }}
        />

        <InputField
          required={false}
          type="text"
          name="note"
          label="Poznámka"
          value={invoice.note}
          handleChange={(e) => {
            setInvoice({ ...invoice, note: e.target.value });
          }}
        />

        <input type="submit" className="btn btn-primary" value="Uložit" />
      </form>
    </div>
  );
};

export default InvoiceForm;