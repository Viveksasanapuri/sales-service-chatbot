from rest_framework import serializers
from .models import Category, ChatbotQA

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'


class QASerializer(serializers.ModelSerializer):
    class Meta:
        model = ChatbotQA
        fields = '__all__'
