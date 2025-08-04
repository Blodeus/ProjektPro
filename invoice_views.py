from rest_framework import viewsets, status, generics, serializers
from rest_framework.response import Response


from ..serializers import InvoiceSerializer
from ..models import Invoice
from ..services.invoice_service import InvoiceService


class InvoiceViewSet(viewsets.ModelViewSet):
    queryset = Invoice.objects.all()
    serializer_class = InvoiceSerializer

    def update(self, request, *args, **kwargs):
        instance = self.get_object()

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        instance.hidden = True
        instance.save(update_fields=["hidden"])

        validated_data = serializer.validated_data
        validated_data.pop('hidden', None)
        new_instance = Invoice.objects.create(**validated_data, hidden=False)

        output_serializer = self.get_serializer(new_instance)
        return Response(output_serializer.data, status=status.HTTP_200_OK)

    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.hidden = True
        instance.save(update_fields=["hidden"])
        return Response(status=status.HTTP_204_NO_CONTENT)

    def list(self, request):
        show_hidden = request.GET.get('show_hidden', 'false').lower() == 'true'
        invoice_number = request.GET.get('invoice_number')
        seller = request.GET.get('seller')
        buyer = request.GET.get('buyer')
        product = request.GET.get('product')
        min_price = request.GET.get('minPrice')
        max_price = request.GET.get('maxPrice')

        try:
            queryset = InvoiceService.get_filtered_queryset(
                invoice_number=invoice_number,
                seller=seller,
                buyer=buyer,
                product=product,
                min_price=min_price,
                max_price=max_price,
                show_hidden=show_hidden
            )
        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)



