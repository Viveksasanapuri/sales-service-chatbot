from django.db import models

class Category(models.Model):
    name = models.CharField(max_length=100)


    def __str__(self):
        return self.name


class ChatbotQA(models.Model):
    category = models.ForeignKey(Category, on_delete=models.CASCADE)
    question = models.TextField()
    answer = models.TextField()

    def __str__(self):
        return self.question
class Support(models.Model):
    name = models.CharField(max_length=100)
    

    def __str__(self):
        return self.name