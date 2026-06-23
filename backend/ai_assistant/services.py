from openai import OpenAI
from decouple import config

client = OpenAI(
    api_key=config("OPENAI_API_KEY")
)


def get_ai_response(symptoms):

    prompt = f"""
    Patient symptoms:
    {symptoms}

    Provide:
    1. Possible conditions
    2. Risk level
    3. Recommended department

    Keep response concise.
    """

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    return response.choices[0].message.content
