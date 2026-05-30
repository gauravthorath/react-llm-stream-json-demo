export const readSseStream = async (
  response: Response,
  onDelta: (delta: string) => void,
) => {
  const reader = response.body?.getReader();
  if (!reader) return;

  const decoder = new TextDecoder();
  let pending = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    pending += decoder.decode(value, { stream: true });

    const events = pending.split("\n\n");
    pending = events.pop() ?? "";

    for (const event of events) {
      const dataLine = event
        .split("\n")
        .find((line) => line.startsWith("data: "));

      if (dataLine) {
        onDelta(dataLine.slice("data: ".length));
      }
    }
  }

  if (pending.trim()) {
    const dataLine = pending
      .split("\n")
      .find((line) => line.startsWith("data: "));

    if (dataLine) {
      onDelta(dataLine.slice("data: ".length));
    }
  }
};
