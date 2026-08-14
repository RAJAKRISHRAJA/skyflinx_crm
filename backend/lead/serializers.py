from rest_framework import serializers

from .models import Lead


class LeadSerializer(serializers.ModelSerializer):
    class Meta:
        model = Lead
        fields = [
            'id', 'name', 'mobile', 'email', 'course', 'branch',
            'source', 'status', 'priority', 'notes',
            'followup_date', 'followup_time', 'created_at', 'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def validate_name(self, value):
        if not value or not value.strip():
            raise serializers.ValidationError('Name is required.')
        return value.strip()

    def validate_mobile(self, value):
        if not value.isdigit() or len(value) != 10:
            raise serializers.ValidationError('Mobile number must be exactly 10 digits.')
        return value

    def validate_email(self, value):
        # EmailField already validates format; this allows blank/None gracefully
        return value
