from pydantic import BaseModel


class GhostReplyRequest(BaseModel):
   message: str
   tone: str

