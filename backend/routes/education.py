from flask import Blueprint, jsonify

education_bp = Blueprint('education', __name__)


@education_bp.get('/content')
def content():
    return jsonify({
        'articles': [
            {
                'title': 'What is Dengue? Overview and Transmission',
                'url': 'https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue'
            },
            {
                'title': 'Dengue Symptoms and Treatment',
                'url': 'https://www.cdc.gov/dengue/index.html'
            },
        ],
        'videos': [
            {
                'title': 'Prevent Dengue: Eliminate Mosquito Breeding Sites',
                'url': 'https://www.youtube.com/watch?v=lz6n9Yt5w7Q'
            },
            {
                'title': 'Recognizing Dengue Symptoms Early',
                'url': 'https://www.youtube.com/watch?v=0iZk9R0pJXw'
            }
        ],
        'infographics': [
            {
                'title': 'Dengue Prevention Tips',
                'url': 'https://www.who.int/images/default-source/health-topics/dengue/dengue-prevention.png'
            }
        ]
    })
