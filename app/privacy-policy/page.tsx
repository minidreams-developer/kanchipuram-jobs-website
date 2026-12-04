"use client";

import React from "react";

type PolicySectionProps = {
  number: string;
  title: string;
  points: {
    heading: string;
    content: string;
  }[];
};

function PolicySection({ number, title, points }: PolicySectionProps) {
  return (
    <section className="mb-8">
      <h3 className="mb-4 flex items-start gap-3 text-lg font-bold text-[#7d1939]">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f8e7ec] text-sm font-bold text-[#ac1e44]">
          {number}
        </span>
        {title}
      </h3>

      <div className="space-y-4 pl-1 sm:pl-11">
        {points.map((point, index) => (
          <div key={index}>
            <h4 className="mb-1 font-semibold text-[#351b27]">
              {point.heading}
            </h4>
            <p className="text-[14px] leading-7 text-[#66515b]">
              {point.content}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function PolicyHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-7 border-b border-[#ead9de] pb-4">
      <h2 className="text-xl font-bold leading-snug text-[#7d1939] sm:text-2xl">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-6 text-[#806c75]">{subtitle}</p>
    </div>
  );
}

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#fcf7f8] px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-5xl">
        {/* PAGE HEADER */}
        <div className="mb-8 text-center">
          <span className="inline-block rounded-full bg-[#f8e7ec] px-4 py-2 text-xs font-bold tracking-wider text-[#ac1e44]">
            KANCHIPURAM JOBS
          </span>

          <h1 className="mt-4 text-3xl font-bold text-[#24151a] sm:text-4xl">
            Terms & Privacy Policy
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#806c75]">
            Please read our Terms, Usage and Privacy Policy carefully. This
            policy applies to Job Seekers, Recruiters and Employers.
          </p>
        </div>

        {/* TOP NAVIGATION */}
        <div className="mb-6 mx-auto flex w-full max-w-5xl items-center gap-3 rounded-xl bg-[#fff8fa] p-2">
          <a
            href="#job-seeker"
            className="flex-1 rounded-lg bg-white px-5 py-3 text-center text-sm font-semibold text-[#ac1e44] shadow-sm transition hover:bg-[#f8e7ec]"
          >
       Job Seeker Privacy Policy
          </a>

          <a
            href="#recruiter"
            className="flex-1 rounded-lg border border-[#ead9de] bg-white px-5 py-3 text-center text-sm font-semibold text-[#ac1e44] shadow-sm transition hover:bg-[#f8e7ec]"
          >
            Recruiter Privacy Policy
          </a>
        </div>

        {/* SINGLE POLICY CARD */}
        <div className="rounded-2xl border border-[#ead9de] bg-white p-5 shadow-[0_12px_45px_rgba(95,25,52,0.07)] sm:p-9 lg:p-12">
          {/* ================= JOB SEEKER ================= */}
          <div id="job-seeker" className="scroll-mt-24">
            <div className="mb-6 rounded-xl bg-[#f8e7ec] p-5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#ac1e44]">
                01 · Job Seeker Policy
              </span>

              <h2 className="mt-2 text-2xl font-bold text-[#7d1939]">
                KANCHIPURAM JOBS — JOB SEEKER TERMS, USAGE & PRIVACY POLICY
              </h2>

              <div className="mt-4 space-y-2 text-sm leading-6 text-[#593442]">
                <p>
                  <strong>Product Name:</strong> Kanchipuram Jobs (A Portal of
                  Siva Sakthi Staffing Solutions)
                </p>
                <p>
                  <strong>Applicable To:</strong> Individual Candidates,
                  Applicants, and Workforce Resources ("Job Seekers" or
                  "Applicants")
                </p>
                <p>
                  <strong>Last Updated:</strong> 24/11/2026
                </p>
              </div>
            </div>

            <p className="mb-8 text-sm leading-7 text-[#66515b]">
              Welcome to Kanchipuram Jobs, a mobile application and web
              recruitment platform owned and operated by Siva Sakthi Staffing
              Solutions. By registering an account, creating a profile, or
              applying for employment opportunities on Kanchipuram Jobs, you
              enter into a legally binding agreement with Kanchipuram Jobs and
              unconditionally accept these Job Seeker Terms & Usage Policy
              alongside our Privacy Policy.
            </p>

            <PolicyHeading
              title="JOB SEEKER TERMS & USAGE POLICY"
              subtitle="Terms and conditions applicable to individual candidates and applicants."
            />

            <PolicySection
              number="1"
              title="Eligibility & Account Integrity"
              points={[
                {
                  heading: "Minimum Age (18+)",
                  content:
                    "You must be at least 18 years of age and legally competent to enter into a binding contract under the Indian Contract Act, 1872 to create a Job Seeker account on Kanchipuram Jobs.",
                },
                {
                  heading: "One Account Per Individual",
                  content:
                    "You may maintain only one active Job Seeker profile. Creating duplicate accounts or registering on behalf of friends, family members, or third parties to bypass recruiter rejections, manipulate visibility, or spam applications is strictly prohibited.",
                },
                {
                  heading: "Credential Security",
                  content:
                    "You are solely responsible for safeguarding your login credentials, passwords, and One-Time Passwords (OTPs), and for all activities occurring under your account. Notify us immediately at support@kanchipuramjobs.in if you suspect unauthorized access.",
                },
              ]}
            />

            <PolicySection
              number="2"
              title="Profile Integrity & Photograph Standards"
              points={[
                {
                  heading: "Truthful Credentials",
                  content:
                    "Every detail in your profile, including your legal name, contact number, location, educational qualifications, trade certifications, work experience, and salary history, must be truthful, current, and verifiable. Submitting forged degrees, fake experience certificates, or doctored pay slips will lead to immediate permanent banning and legal action.",
                },
                {
                  heading: "Profile Photograph Standards",
                  content:
                    "If you upload a profile picture, it must be a clear, professional likeness of yourself. Kanchipuram Jobs reserves the right to remove inappropriate, blurry, or non-personal images and request a replacement. By uploading your photo, you authorize Kanchipuram Jobs to display it to verified Employers for legitimate recruitment purposes.",
                },
              ]}
            />

            <PolicySection
              number="3"
              title="Permitted Uses"
              points={[
                {
                  heading: "Professional Profile",
                  content:
                    "Create and maintain a professional resume and skill profile for legitimate employment or manpower deployment opportunities.",
                },
                {
                  heading: "Browse Job Openings",
                  content:
                    "Browse verified job openings and submit applications for roles matching skills, qualifications, availability.",
                },
                {
                  heading: "Communication",
                  content:
                    "Communicate directly with verified Recruiters and Employers through approved in-app channels re active applications, interviews, onboarding.",
                },
              ]}
            />

            <PolicySection
              number="4"
              title="Application & Interview Commitments"
              points={[
                {
                  heading: "24-Hour Response Window",
                  content:
                    "If an Employer or Kanchipuram Jobs contacts you regarding your job application, you are expected to respond within 24 hours.",
                },
                {
                  heading: "Honoring Job Offers",
                  content:
                    "Once you accept an offer letter or confirm a joining date, you must make every sincere effort to report on time. Repeatedly failing to attend confirmed interviews or accepted joining dates ghosting without prior notice may result in profile de prioritization or account suspension.",
                },
                {
                  heading: "Zero Job Fees",
                  content:
                    "Kanchipuram Jobs is 100% free for Job Seekers to apply for jobs. Never pay money to any recruiter or employer for registration, interviews, or job offers.",
                },
              ]}
            />

            <PolicySection
              number="5"
              title="Strictly Prohibited Conduct"
              points={[
                {
                  heading: "Impersonate Others",
                  content:
                    " Apply for roles on behalf of another person or attend interviews using proxy candidates.",
                },
                {
                  heading: "Spam or Misuse Applications",
                  content:
                    "Mass-apply indiscriminately to unrelated roles using automated scripts, bots, or repetitive copy-paste messages.",
                },
                {
                  heading: "Harass or Misbehave",
                  content:
                    "Use abusive, discriminatory, threatening, or unprofessional language toward Recruiters, Employers, or Kanchipuram Jobs support staff.",
                },
                {
                  heading: "Solicit Non-Employment Services",
                  content:
                    "Use the platform to promote personal businesses, multi-level marketing schemes, loans, or unrelated commercial services.",
                },
                {
                  heading: "Share Employer Data",
                  content:
                    "Copy, publish, transfer, or sell Employer contact numbers, internal documents, or confidential interview details to external parties.",
                },
              ]}
            />

            <PolicySection
              number="6"
              title="Due Diligence, Safety & Mandatory Reporting"
              points={[
                {
                  heading: "Verify Before Joining",
                  content:
                    "While Kanchipuram Jobs conducts verification checks on employers, you are advised to conduct your own independent due diligence regarding the employer and workplace before accepting an offer or joining.",
                },
                {
                  heading: "Protect Sensitive Documents",
                  content:
                    " Never share sensitive personal documents (such as Aadhaar, PAN, or bank account details) during initial phone calls or shortlisting. Share them only after verifying the Employer's identity and receiving a formal offer letter or official background-verification request.",
                },
                {
                  heading: "Mandatory Reporting",
                  content:
                    "If you encounter any suspicious employer, fake job listing, or demand for money, you must report it immediately through the in-app Report button or by emailing support@kanchipuramjobs.in",
                },
              ]}
            />

            <PolicySection
              number="7"
              title="Policy Enforcement & Disclaimers"
              points={[
                {
                  heading: "Enforcement Actions",
                  content:
                    "If you violate this Policy, Kanchipuram Jobs reserves the right to: (1) issue a formal warning or temporarily restrict your ability to apply for jobs (2) remove unverified profiles, resumes, or flagged content and (3) permanently suspend or ban your account, block future registrations, and initiate legal action where applicable.",
                },
                {
                  heading: "No Employment Guarantee",
                  content:
                    "Kanchipuram Jobs acts strictly as a technology facilitator connecting Job Seekers and Employers. Kanchipuram Jobs / Siva Sakthi Staffing Solutions does not guarantee job placement or permanent employment to any Applicant.",
                },
              ]}
            />

            {/* JOB SEEKER PRIVACY */}
            <div className="mt-10">
              <PolicyHeading
                title="JOB SEEKER PRIVACY POLICY (DPDP ACT & STORE COMPLIANT)"
                subtitle="Information about personal data collection, processing, retention and your privacy rights."
              />

              <PolicySection
                number="1"
                title="Affirmative Consent & Communications"
                points={[
                  {
                    heading: "Consent to Processing",
                    content:
                      "By registering on Kanchipuram Jobs, you act as a Data Principal under India's Digital Personal Data Protection Act, 2023 (DPDP Act) and provide free, specific, informed, and unambiguous consent to process your personal data for recruitment and job-matching services.",
                  },
                  {
                    heading: "Alerts & Notifications",
                    content:
                      "Upon registration, your email address and phone number will be used to send essential transactional job alerts (OTPs, interview schedules, application updates) via SMS, WhatsApp, RCS, or email. Promotional newsletters are sent only with your opt-in consent, and you may opt out at any time.",
                  },
                ]}
              />

              <PolicySection
                number="2"
                title="Personal Data We Collect & Permissions"
                points={[
                  {
                    heading: "Profile & Career Data",
                    content:
                      "Full name, mobile number, email address, residential city/district, educational qualifications, trade skills, work experience, current/expected salary, resume/CV files, and profile photograph.",
                  },
                  {
                    heading: "Device & Technical Data",
                    content:
                      "IP address, device model, OS version, crash diagnostics, and approximate city/district location to match you with nearby job openings.",
                  },
                  {
                    heading: "App Permissions",
                    content:
                      "Storage/Camera (solely to upload resumes or profile photos) and Push Notifications (for interview and application alerts).",
                  },
                  {
                    heading: "No Sale of Data",
                    content:
                      "We never sell, rent, or trade your personal data or resume to third-party data brokers or external marketing agencies. Your profile is shared strictly with verified Employers for active recruitment purposes.",
                  },
                ]}
              />

              <PolicySection
                number="3"
                title="Data Retention & Account Deletion"
                points={[
                  {
                    heading: "Data Retention",
                    content:
                      "Your personal data is retained only while your account remains active or as required under Indian law.",
                  },
                  {
                    heading: "Account Deletion",
                    content:
                      "You can permanently delete your account and personal data at any time inside the app via Settings > Account > Delete Account, or through our public web portal at [Insert Web Deletion URL]. Account deletion and data erasure are completed within 15–30 days.",
                  },
                ]}
              />

              <PolicySection
                number="4"
                title="Your DPDP Act Rights & Grievance Officer"
                points={[
                  {
                    heading: "Your Rights",
                    content:
                      "You may request access to a summary of your personal data, correction of inaccurate information, withdrawal of consent, and erasure of your personal data.",
                  },
                  {
                    heading: "Grievance Officer",
                    content:
                      "Name: Kolanji\nOrganization: Siva Sakthi Staffing Solutions\nEmail: support@kanchipuramjobs.in",
                  },
                  {
                    heading: "Response Timeline",
                    content:
                      "Grievances will be acknowledged within 48 hours and resolved within 15 days.",
                  },
                ]}
              />
            </div>

            {/* JOB SEEKER ACCEPTANCE */}
            <div className="mt-10 rounded-xl border border-[#ead9de] bg-[#fcf7f8] p-5">
              <h3 className="mb-3 font-bold text-[#7d1939]">
                JOB SEEKER ACCEPTANCE (ONBOARDING CONSENT)
              </h3>
              <p className="text-sm leading-7 text-[#593442]">
                “I [ ] am 18 years of age or older, and I have read and agree to
                the Kanchipuram Jobs Job Seeker Terms, Usage Policy, and Privacy
                Policy.”
              </p>
            </div>
          </div>

          {/* ================= DIVIDER ================= */}
          <div className="my-12 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#ead9de]" />
            <span className="rounded-full bg-[#f8e7ec] px-4 py-2 text-xs font-bold text-[#ac1e44]">
              RECRUITER POLICY
            </span>
            <div className="h-px flex-1 bg-[#ead9de]" />
          </div>

          {/* ================= RECRUITER ================= */}
          <div id="recruiter" className="scroll-mt-24">
            <div className="mb-6 rounded-xl bg-[#f8e7ec] p-5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#ac1e44]">
                02 · Recruiter Policy
              </span>

              <h2 className="mt-2 text-2xl font-bold text-[#7d1939]">
                KANCHIPURAM JOBS — RECRUITER & EMPLOYER TERMS, USAGE & PRIVACY
                POLICY
              </h2>

              <div className="mt-4 space-y-2 text-sm leading-6 text-[#593442]">
                <p>
                  <strong>Product Name:</strong> Kanchipuram Jobs (A Portal of
                  Siva Sakthi Staffing Solutions)
                </p>
                <p>
                  <strong>Applicable To:</strong> Business Owners, Hiring
                  Companies, HR Teams, Staffing Agencies, Authorized Talent
                  Acquisition Representatives
                </p>
                <p>
                  <strong>Last Updated:</strong> 24/11/2026
                </p>
              </div>
            </div>

            <p className="mb-8 text-sm leading-7 text-[#66515b]">
              Welcome to Kanchipuram Jobs, a mobile application and web
              recruitment platform owned and operated by Siva Sakthi Staffing
              Solutions. By registering a Recruiter or Employer account, posting
              vacancies, or accessing candidate profiles on Kanchipuram Jobs,
              you enter into a legally binding electronic agreement with
              Kanchipuram Jobs and unconditionally accept these Recruiter &
              Employer Terms, Usage Policy, and Privacy Policy.
            </p>

            <PolicyHeading
              title="RECRUITER & EMPLOYER TERMS & USAGE POLICY"
              subtitle="Terms and conditions applicable to businesses, employers and authorized recruiters."
            />

            <PolicySection
              number="1"
              title="Business Authorization, KYC Verification & Account Integrity"
              points={[
                {
                  heading: "Authorized Representative",
                  content:
                    "You warrant that you are at least 18 years of age and are a legally authorized employee, proprietor, director, or contracted recruiting representative of a duly registered business entity.",
                },
                {
                  heading: "Mandatory KYC Verification",
                  content:
                    "Kanchipuram Jobs reserves the right to verify your business credentials (such as GSTIN, Udyam Registration, Certificate of Incorporation, PAN, or official corporate email domain) prior to activating job postings or candidate database access. These documents are used strictly for authentication and are never shared publicly.",
                },
                {
                  heading: "Direct Hiring Only",
                  content:
                    " You may post jobs only for the organization you directly represent. External recruitment or staffing agencies may post vacancies on behalf of a client only after submitting a valid written authorization letter or official email confirmation from that client.",
                },
                {
                  heading: "No Account Sharing",
                  content:
                    "Recruiter login credentials and OTPs are assigned to authorized representatives only and must not be shared across unverified third parties or external agencies.",
                },
                {
                  heading: "Brand & Social Media Promotion",
                  content:
                    "By uploading your company logo, you authorize Kanchipuram Jobs to display it alongside your job listings and client roster. To maximize candidate reach, Kanchipuram Jobs reserves the right to cross-publish your job listings on partner job boards and official social media handles (such as LinkedIn, Indeed, and Instagram etc).",
                },
              ]}
            />

            <PolicySection
              number="2"
              title="Job Posting Standards & Fair Hiring Conditions"
              points={[
                {
                  heading: "Genuine Vacancies Only",
                  content:
                    "You may post only active, legitimate job openings or manpower requirements. Posting ghost jobs solely to harvest resumes or build a cold database is strictly prohibited.",
                },
                {
                  heading: "Truthful & Clear Role Details",
                  content:
                    " Job listings must accurately state the job title, work location, shift timings, required skills/qualifications, nature of employment (full-time, contract, or temporary), and realistic compensation/salary range. Offering a lower salary or inferior terms during the interview or offer stage than what was advertised on Kanchipuram Jobs is strictly prohibited and will result in account suspension.",
                },
                {
                  heading: "Zero Upfront Fees to Candidates",
                  content:
                    " You must never charge, demand, or accept registration fees, interview fees, training deposits, or placement charges from Job Seekers. All commercial fees are strictly between the Employer/Recruiter and Siva Sakthi Staffing Solutions",
                },
                {
                  heading: "No Document Collection at Shortlisting",
                  content:
                    "Employers are strictly prohibited from demanding sensitive personal or government IDs (such as Aadhaar card, PAN card, or bank details) from Applicants during the initial shortlisting or pre-interview stage. Collect verification documents only after issuing a formal selection or offer.",
                },
                {
                  heading: "Non-Discrimination & Prohibited Industries",
                  content:
                    "Job postings must comply with applicable Indian labour and equal-opportunity laws and must not contain unlawful discrimination based on caste, religion, gender, marital status, or disability. Jobs involving the consumption or promotion of alcohol, tobacco/smoking, gambling, betting, adult content, or illegal activities are strictly prohibited.",
                },
                {
                  heading: "Fair Skill Assessments",
                  content:
                    "Any test or assignment given to Applicants must be fair, unpaid-work-free, and directly relevant to the advertised job role.",
                },
                {
                  heading: "Mandatory Offer Letter & Timely Salary",
                  content:
                    "Upon selecting an Applicant, you must issue a clear written Offer Letter specifying the role, responsibilities, remuneration, payment cycle, and complete office address. You must pay promised wages/stipends on time as agreed.",
                },
                {
                  heading: "72-Hour Complaint Resolution",
                  content:
                    " You must respond within 72 working hours to any Applicant complaint forwarded to you by Kanchipuram Jobs. Failure to respond may result in temporary or permanent account suspension.",
                },
                {
                  heading: "Probation / Performance Review",
                  content:
                    "Where an Applicant’s performance is unsatisfactory after joining, Kanchipuram Jobs recommends evaluating and communicating employment decisions transparently within the initial 15 days in compliance with applicable Indian labour laws.",
                },
              ]}
            />

            <PolicySection
              number="3"
              title="Candidate Data Protection (DPDP Act Compliance)"
              points={[
                {
                  heading: "Strict Purpose Limitation",
                  content:
                    "You may access, download, and use Job Seeker contact details and resumes solely for evaluating and contacting candidates for your active, posted vacancies.",
                },
                {
                  heading: "No Data Harvesting, Spam, or Resale",
                  content:
                    "Scraping, bulk-exporting, selling, renting, or transferring candidate databases to third-party job boards, marketing agencies, or sister concerns—or sending unsolicited promotional messages to Applicants—is illegal under the DPDP Act, 2023 and will result in permanent termination and legal prosecution.",
                },
                {
                  heading: "Data Security & Deletion",
                  content:
                    "You must store downloaded resumes securely and permanently delete candidate personal data once the hiring requirement is closed or if a candidate withdraws consent.",
                },
              ]}
            />

            <PolicySection
              number="4"
              title="Non-Circumvention & Commercial Payments"
              points={[
                {
                  heading: "Non-Circumvention",
                  content:
                    "Recruiters must not manipulate platform workflows or encourage Job Seekers to bypass Kanchipuram Jobs tracking mechanisms to evade agreed commercial placement fees, subscription terms, or service obligations.",
                },
                {
                  heading: "100% Advance Payment & Refunds",
                  content:
                    ": All paid recruitment plans, job credits, or staffing services offered by Kanchipuram Jobs are payable on a 100% advance basis. Refunds, if applicable, are governed strictly by our published Refund Policy (and Apple App Store / Google Play billing rules for in-app purchases).",
                },
              ]}
            />

            <PolicySection
              number="5"
              title="Policy Enforcement, Disclaimers & Jurisdiction"
              points={[
                {
                  heading: "Enforcement Actions",
                  content:
                    "Violations of this Policy will result in: (1) immediate takedown of misleading or non-compliant job listings; (2) revocation of resume search privileges or freezing of active Recruiter seats without refund; and (3) permanent account termination, blacklisting of associated business entities, and legal action for data misuse or fee circumvention.",
                },
                {
                  heading: "No Guarantee of Hiring",
                  content:
                    "Kanchipuram Jobs acts solely as a technology facilitator connecting Employers and Job Seekers. Siva Sakthi Staffing Solutions does not guarantee that posting a job will result in a hire, nor does it guarantee the absolute accuracy of user-submitted resumes. Employers remain responsible for conducting final interviews and background verification prior to hiring.",
                },
                {
                  heading: "Governing Law",
                  content:
                    " These Terms are governed by the laws of India, with exclusive jurisdiction vested in the competent courts of [Chennai / Kanchipuram District, Tamil Nadu], India.",
                },
              ]}
            />

            {/* RECRUITER PRIVACY */}
            <div className="mt-10">
              <PolicyHeading
                title="RECRUITER PRIVACY POLICY (DPDP ACT & STORE COMPLIANT)"
                subtitle="Data Fiduciary: Siva Sakthi Staffing Solutions"
              />

              <PolicySection
                number="1"
                title="Consent & Purpose of Processing"
                points={[
                  {
                    heading: "Consent Under DPDP Act",
                    content:
                      "By registering as a Recruiter/Employer on Kanchipuram Jobs, you provide free, specific, informed, and unambiguous consent under the Digital Personal Data Protection Act, 2023 DPDP Act for Siva Sakthi Staffing Solutions to process your personal and business data to verify your organization, publish job listings, facilitate candidate matching, process billing, and provide support.",
                  },
                  {
                    heading: "Transactional vs. Marketing Alerts",
                    content:
                      "Upon registration, your corporate email and phone number will be used to send essential transactional notifications (OTPs, candidate applications, interview updates, billing alerts) via SMS, WhatsApp, RCS, or email. Promotional newsletters are sent only with your opt-in consent, and you may opt out at any time.",
                  },
                ]}
              />

              <PolicySection
                number="2"
                title="Data We Collect & Device Permissions"
                points={[
                  {
                    heading: "Recruiter & Business Data",
                    content:
                      "Authorized representative's name, designation, corporate email, mobile phone number, company name, office address, company logo, billing/GST details, and business KYC verification documents.",
                  },
                  {
                    heading: "Technical & Device Data",
                    content:
                      "IP address, device model, OS version, crash logs, and approximate city/district location to match vacancies with local workforce talent.",
                  },
                  {
                    heading: "App Permissions",
                    content:
                      "Storage/Camera (solely to upload company logos or KYC documents) and Push Notifications (for real-time applicant alerts). We never sell personal or business data to third-party data brokers.",
                  },
                ]}
              />

              <PolicySection
                number="3"
                title="Data Retention & Account Deletion"
                points={[
                  {
                    heading: "Data Retention",
                    content:
                      "Your account data is retained only while your account remains active or as required under Indian tax, GST, and corporate laws.  ",
                  },
                  {
                    heading: "Account Deletion",
                    content:
                      "You can permanently delete your account and associated personal data anytime inside the app via Settings > Account > Delete Account, or via our public web link at [Insert Web Deletion URL]. Account deletion is completed within 15–30 days (excluding statutory tax/invoice records retained under Indian law).",
                  },
                ]}
              />

              <PolicySection
                number="4"
                title="Your DPDP Act Rights & Grievance Officer"
                points={[
                  {
                    heading: "Your Rights",
                    content:
                      "You may request access to a summary of your personal data, correction of information, withdrawal of consent, and submission of privacy complaints.",
                  },
                  {
                    heading: "Grievance Officer",
                    content:
                      "Name: Kolanji.K\nOrganization: Siva Sakthi Staffing Solutions\nEmail: support@kanchipuramjobs.in",
                  },
                  {
                    heading: "Response Timeline",
                    content:
                      "Grievances will be acknowledged within 48 hours and resolved within 15 days.",
                  },
                ]}
              />
            </div>

            {/* RECRUITER SAFETY TIPS */}
            <div className="mt-10 rounded-xl border border-[#ead9de] bg-[#fcf7f8] p-5">
              <h3 className="mb-4 font-bold text-[#7d1939]">
                RECRUITER SAFETY TIPS (QUICK IN-APP GUIDE)
              </h3>

              <div className="space-y-3 text-sm leading-6 text-[#593442]">
                <p>
                  <strong>1. Verify Candidate Credentials</strong>
                </p>
                <p>
                  <strong>2. Keep Communication Transparent</strong>
                </p>
                <p>
                  <strong>3. Report Suspicious Profiles</strong>
                </p>
              </div>
            </div>

            {/* RECRUITER ACCEPTANCE */}
            <div className="mt-6 rounded-xl border border-[#ead9de] bg-[#fcf7f8] p-5">
              <h3 className="mb-3 font-bold text-[#7d1939]">
                RECRUITER ACCEPTANCE (ONBOARDING CONSENT)
              </h3>

              <p className="text-sm leading-7 text-[#593442]">
                “I confirm I am an authorized business representative, and I
                have read and agree to the Kanchipuram Jobs Recruiter & Employer
                Terms, Usage Policy, and Privacy Policy.”
              </p>
            </div>
          </div>

          {/* FOOTER */}
          <div className="mt-12 border-t border-[#ead9de] pt-6 text-center">
            <p className="text-sm font-semibold text-[#7d1939]">
              Kanchipuram Jobs
            </p>
            <p className="mt-1 text-xs text-[#806c75]">
              A Portal of Siva Sakthi Staffing Solutions
            </p>
            <p className="mt-2 text-xs text-[#806c75]">
              Last Updated: 24/11/2026
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
