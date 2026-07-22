import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

interface LeadData {
  name: string;
  email: string;
  company: string;
  phone?: string;
  teamSize?: string;
  program?: string;
  message?: string;
  submittedAt: string;
}

// Store leads in a JSON file (replace with a database in production)
const LEADS_FILE = path.join(process.cwd(), "data", "leads.json");

function ensureDataDir() {
  const dir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(LEADS_FILE)) {
    fs.writeFileSync(LEADS_FILE, JSON.stringify([], null, 2));
  }
}

function readLeads(): LeadData[] {
  try {
    ensureDataDir();
    const content = fs.readFileSync(LEADS_FILE, "utf-8");
    return JSON.parse(content);
  } catch {
    return [];
  }
}

function writeLeads(leads: LeadData[]) {
  ensureDataDir();
  fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2));
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    if (!body.name || !body.email || !body.company) {
      return NextResponse.json(
        { error: "Name, email, and company are required" },
        { status: 400 }
      );
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    const lead: LeadData = {
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
      company: body.company.trim(),
      phone: body.phone?.trim() || "",
      teamSize: body.teamSize || "",
      program: body.program || "",
      message: body.message?.trim() || "",
      submittedAt: new Date().toISOString(),
    };

    // Store lead
    const leads = readLeads();
    leads.push(lead);
    writeLeads(leads);

    console.log("New lead captured:", lead);

    return NextResponse.json(
      {
        success: true,
        message: "Thank you! We'll be in touch within 24 hours.",
        leadId: `LEAD-${Date.now()}`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error processing lead:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const leads = readLeads();
    return NextResponse.json({
      total: leads.length,
      leads: leads.map((lead, index) => ({ id: index + 1, ...lead })),
    });
  } catch (error) {
    console.error("Error fetching leads:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
