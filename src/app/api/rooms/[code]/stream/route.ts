import { getRoom, subscribeRoom } from "@/lib/roomStore";
import { getCaseById } from "@/data/cases";
import { sanitizeCaseForClient } from "@/lib/caseSecurity";
import { RoomState } from "@/types/game";

export const dynamic = "force-dynamic";

function buildPayload(room: RoomState) {
  const rawCase = getCaseById(room.caseId);
  const casePack = rawCase
    ? sanitizeCaseForClient(rawCase, room.currentPhase, room.status === "solved")
    : null;
  return { room, casePack };
}

export async function GET(
  request: Request,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const room = await getRoom(code);

  if (!room) {
    return new Response("Room not found", { status: 404 });
  }

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    start(controller) {
      const send = (data: unknown) => {
        try {
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify(data)}\n\n`)
          );
        } catch {
          // Stream already closed
        }
      };

      send(buildPayload(room));

      const unsubscribe = subscribeRoom(code, (updatedState) => {
        send(buildPayload(updatedState));
      });

      const heartbeat = setInterval(() => {
        try {
          controller.enqueue(encoder.encode(": keep-alive\n\n"));
        } catch {
          clearInterval(heartbeat);
        }
      }, 20000);

      request.signal.addEventListener("abort", () => {
        clearInterval(heartbeat);
        unsubscribe();
        try {
          controller.close();
        } catch {
          // Already closed
        }
      });
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
