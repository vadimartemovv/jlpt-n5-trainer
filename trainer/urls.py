from django.urls import path

from . import views

app_name = 'trainer'

urlpatterns = [
    path('', views.home, name='home'),
    path('theory/', views.theory, name='theory'),
    path('theory/<slug:topic_id>/', views.theory_topic, name='theory_topic'),
    path('practice/', views.practice, name='practice'),
    path('practice/<slug:topic_id>/', views.practice_session, name='practice_session'),
    path('api/check-answer/', views.check_answer, name='check_answer'),
    path('mock/', views.mock_intro, name='mock'),
    path('mock/run/', views.mock_run, name='mock_run'),
    path('mock/results/', views.mock_results, name='mock_results'),
    path('progress/', views.progress, name='progress'),
    path('about/', views.about, name='about'),
]
