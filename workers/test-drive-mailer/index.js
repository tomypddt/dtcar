import { WorkerEntrypoint } from "cloudflare:workers";

// Service-binding RPC only: this worker has no public HTTP send endpoint.
export default class TestDriveMailer extends WorkerEntrypoint {
  fetch() { return new Response(null, {status:404}); }
  async sendBooking({subject, text, html}) {
    try {
      const result = await this.env.EMAIL.send({
        from: "test-drive@bookings.dtcar.ph", to: "management@dtcar.ph", subject, text, html
      });
      return {messageId:result?.messageId || null};
    } catch (error) {
      const code=String(error?.code || "");
      return {rejected:/^E_(RECIPIENT_NOT_ALLOWED|SENDER_NOT_VERIFIED|RATE_LIMITED|INVALID_.*)$/.test(code)};
    }
  }
}
