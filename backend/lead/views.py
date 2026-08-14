from django.db.models import Q
from rest_framework import generics

from .models import Lead
from .serializers import LeadSerializer


class LeadListCreateView(generics.ListCreateAPIView):
    """
    GET  /api/leads/  -> list leads (supports ?search= and ?status= & ?branch=)
    POST /api/leads/  -> create a new lead
    """
    serializer_class = LeadSerializer

    def get_queryset(self):
        queryset = Lead.objects.all()

        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(name__icontains=search) | Q(mobile__icontains=search)
            )

        status_param = self.request.query_params.get('status')
        if status_param:
            queryset = queryset.filter(status=status_param)

        branch_param = self.request.query_params.get('branch')
        if branch_param:
            queryset = queryset.filter(branch__icontains=branch_param)

        return queryset


class LeadDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    GET    /api/leads/{id}/  -> retrieve a lead
    PUT    /api/leads/{id}/  -> update a lead
    DELETE /api/leads/{id}/  -> delete a lead
    """
    queryset = Lead.objects.all()
    serializer_class = LeadSerializer
