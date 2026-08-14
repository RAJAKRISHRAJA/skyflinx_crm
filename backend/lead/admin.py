from django.contrib import admin

from .models import Lead


@admin.register(Lead)
class LeadAdmin(admin.ModelAdmin):
    list_display = ('name', 'mobile', 'course', 'branch', 'status', 'priority', 'followup_date')
    list_filter = ('status', 'branch', 'priority', 'source')
    search_fields = ('name', 'mobile', 'email')
