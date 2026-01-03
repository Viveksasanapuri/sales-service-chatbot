from rest_framework.decorators import api_view
from rest_framework.response import Response
from google import genai
from google.genai import types
from google.genai.errors import APIError, ClientError



client = genai.Client(api_key="AIzaSyBbICLPYDClc0f3sc4xDpjRLdIXVQ0wthA")


system_prompt = """
You are a professional, polite, and concise chatbot designed to assist users with Sales and Service related queries only.

Rules:
- Answer ONLY Sales or Service related questions.
- If out of scope, reply: "I can assist only with Sales or Service related questions."
- Keep answers short and professional (2–4 sentences).
"""


@api_view(["POST"])
def ai_chat(request):
    user_question = (request.data.get("question") or "").strip()

    if not user_question:
        return Response({"answer": "Question is required."}, status=400)

    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=[
                {
                    "role": "user",
                    "parts": [
                        {"text": user_question}
                    ]
                }
            ],
            config=types.GenerateContentConfig(
                system_instruction=system_prompt,
                temperature=0.2,
                max_output_tokens=512,
            ),
        )

        # ✅ SAFE extraction (THIS IS CRITICAL)
        if not response.candidates:
            return Response({"answer": "No response from AI."}, status=502)

        ai_text = response.candidates[0].content.parts[0].text

        return Response({"answer": ai_text})

    except (APIError, ClientError) as e:
        print("Gemini API error:", e)
        return Response(
            {"answer": "AI service unavailable."},
            status=502
        )

    except Exception as e:
        print("Unexpected error:", e)
        return Response(
            {"answer": "Internal server error."},
            status=500
        )
