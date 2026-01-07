import openai
from config import OPEN_API_KEY

openai.api_key = OPEN_API_KEY

async def call_opens(prompt: str):
    response = openai.ChatCompletion.create(
        model="gpt-3.5-turbo",
        messages=[
            {"role": "user", "content": prompt}
        ],
        temperature=0.7
    )
    return response.choices[0].message.content
