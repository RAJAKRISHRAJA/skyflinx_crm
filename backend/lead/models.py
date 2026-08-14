from django.core.validators import RegexValidator
from django.db import models


class Lead(models.Model):
    STATUS_CHOICES = [
        ('new', 'New'),
        ('contacted', 'Contacted'),
        ('interested', 'Interested'),
        ('not_interested', 'Not Interested'),
        ('enrolled', 'Enrolled'),
        ('closed', 'Closed'),
    ]

    PRIORITY_CHOICES = [
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
    ]

    SOURCE_CHOICES = [
        ('website', 'Website'),
        ('referral', 'Referral'),
        ('social_media', 'Social Media'),
        ('walk_in', 'Walk In'),
        ('advertisement', 'Advertisement'),
        ('other', 'Other'),
    ]

    mobile_validator = RegexValidator(
        regex=r'^\d{10}$',
        message='Mobile number must be exactly 10 digits.'
    )

    name = models.CharField(max_length=150)
    mobile = models.CharField(max_length=10, validators=[mobile_validator])
    email = models.EmailField(blank=True, null=True)
    course = models.CharField(max_length=150, blank=True, null=True)
    branch = models.CharField(max_length=150, blank=True, null=True)
    source = models.CharField(max_length=20, choices=SOURCE_CHOICES, default='other')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new')
    priority = models.CharField(max_length=10, choices=PRIORITY_CHOICES, default='medium')
    notes = models.TextField(blank=True, null=True)
    followup_date = models.DateField(blank=True, null=True)
    followup_time = models.TimeField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name} ({self.mobile})'
