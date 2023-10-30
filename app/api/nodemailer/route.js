import { isEmpty } from "@/lib/utils/isEmpty";
import { nodeMailer } from "@/components/nodemailer";
import { generateEmail } from "@/components/nodemailer/inscription";
import { NextResponse } from "next/server";
import isEmail from "validator/lib/isEmail";

export const POST = async (req) => {
  try {
    let res = null;
    const body = await req.json();
    if (isEmpty(body))
      return new NextResponse(
        JSON.stringify({ error: "Data required" }, { status: 400 })
      );
    if (!isEmail(body?.email)) {
      return new NextResponse(
        JSON.stringify(
          { invalidEmail: "Invalid email adress" },
          { status: 403 }
        )
      );
    }
    res = await nodeMailer({
      to: body.email,
      subject: "Inscription réussie",
      ...generateEmail({ name: body.name }),
    });
    if (!isEmpty(res?.error)) {
      console.log(res.error);
      return new NextResponse(JSON.stringify(res, { status: 500 }));
    }
    return new NextResponse(JSON.stringify(res, { status: 200 }));
  } catch (error) {
    return new NextResponse(
      JSON.stringify({ error: error.message }, { status: 500 })
    );
  }
};
