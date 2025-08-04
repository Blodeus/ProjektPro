from ..models import Invoice

class InvoiceService:
    @staticmethod
    def get_filtered_queryset(
        *,
        invoice_number=None,
        seller=None,
        buyer=None,
        product=None,
        min_price=None,
        max_price=None,
        show_hidden=False
    ):
        queryset = Invoice.objects.all()

        if not show_hidden:
            queryset = queryset.filter(hidden=False)

        if invoice_number:
            queryset = queryset.filter(invoiceNumber=invoice_number)

        if seller:
            queryset = queryset.filter(seller=seller)

        if buyer:
            queryset = queryset.filter(buyer=buyer)

        if product:
            queryset = queryset.filter(product__icontains=product)

        if min_price:
            try:
                min_price = float(min_price)
                queryset = queryset.filter(price__gte=min_price)
            except ValueError:
                raise ValueError("Neplatná minimální cena.")

        if max_price:
            try:
                max_price = float(max_price)
                queryset = queryset.filter(price__lte=max_price)
            except ValueError:
                raise ValueError("Neplatná maximální cena.")

        return queryset