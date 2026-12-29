import { POST } from "@/app/api/telegram/route";

jest.mock("next/server", () => ({
  NextResponse: {
    json: jest.fn((body: unknown, init?: { status?: number }) => ({
      body,
      status: init?.status || 200,
      json: () => Promise.resolve(body),
    })),
  },
}));

jest.mock("next/headers", () => ({
  headers: jest.fn(() => new Map([["x-forwarded-for", "127.0.0.1"]])),
}));

describe("/api/telegram", () => {
  beforeEach(() => {
    process.env.TELEGRAM_BOT_TOKEN = "test-token";
    process.env.TELEGRAM_CHAT_ID = "123456";
    jest.clearAllMocks();
  });

  afterEach(() => {
    delete process.env.TELEGRAM_BOT_TOKEN;
    delete process.env.TELEGRAM_CHAT_ID;
  });

  it("should return 422 if question is missing", async () => {
    const req = {
      json: jest.fn().mockResolvedValue({ name: "Test", audience: "jovens" }),
    } as unknown as Request;

    const res = await POST(req);
    expect(res.status).toBe(422);
  });

  it("should return 422 if audience is invalid", async () => {
    const req = {
      json: jest.fn().mockResolvedValue({ question: "Test question", audience: "invalid" }),
    } as unknown as Request;

    const res = await POST(req);
    expect(res.status).toBe(422);
  });

  it("should return 503 when env vars missing", async () => {
    delete process.env.TELEGRAM_BOT_TOKEN;
    delete process.env.TELEGRAM_CHAT_ID;

    const req = {
      json: jest.fn().mockResolvedValue({ question: "Test", audience: "jovens" }),
    } as unknown as Request;

    const res = await POST(req);
    expect(res.status).toBe(503);
  });

  it("should send HTML formatted and escaped message to Telegram", async () => {
    const originalFetch = global.fetch;
    const mockFetch = jest.fn().mockResolvedValue({ ok: true, text: () => Promise.resolve("") });
    global.fetch = mockFetch as unknown as typeof fetch;

    try {
      const req = {
        json: jest.fn().mockResolvedValue({
          name: "Ana <test>",
          question: "Como funciona? 1 < 2 & 3 > 2.",
          audience: "jovens",
        }),
      } as unknown as Request;

      const res = await POST(req);
      expect(res.status).toBe(200);
      expect(mockFetch).toHaveBeenCalledTimes(1);
      const payload = JSON.parse(mockFetch.mock.calls[0][1].body);
      expect(payload.parse_mode).toBe("HTML");
      expect(payload.text).toContain("Ana &lt;test&gt;");
      expect(payload.text).toContain("Como funciona? 1 &lt; 2 &amp; 3 &gt; 2.");
      expect(payload.text).not.toContain("\\.");
    } finally {
      global.fetch = originalFetch;
    }
  });

  it("should return 400 when JSON body is malformed", async () => {
    const req = {
      json: jest.fn().mockRejectedValue(new SyntaxError("Unexpected token")),
    } as unknown as Request;

    const res = await POST(req);
    expect(res.status).toBe(400);
  });
});
