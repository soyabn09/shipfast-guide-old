import Link from "next/link";
import { getSEOTags } from "@/libs/seo";
import config from "@/config";

export const metadata = getSEOTags({
    title: `Terms and Conditions | ${config.appName}`,
    canonicalUrlRelative: "/tos",
});

const TOS = () => {
    return (
        <main className="max-w-xl mx-auto">
            <div className="p-5">
                <Link href="/" className="btn btn-ghost">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="w-5 h-5"
                    >
                        <path
                            fillRule="evenodd"
                            d="M15 10a.75.75 0 01-.75.75H7.612l2.158 1.96a.75.75 0 11-1.04 1.08l-3.5-3.25a.75.75 0 010-1.08l3.5-3.25a.75.75 0 111.04 1.08L7.612 9.25h6.638A.75.75 0 0115 10z"
                            clipRule="evenodd"
                        />
                    </svg>
                    Back
                </Link>
                <h1 className="text-3xl font-extrabold pb-6">
                    Terms and Conditions for {config.appName}
                </h1>

                <pre
                    className="leading-relaxed whitespace-pre-wrap"
                    style={{ fontFamily: "sans-serif" }}
                >
                    {`Terms & Services

Effective Date: May 27, 2024

Welcome to ShipFast Guide. By using our website, you agree to the following Terms & Services.

1. Introduction
   - This website, ShipFast Guide (https://shipfast.guide), is operated by ShipFast Guide. These Terms & Services govern your use of our site and services.

2. Contact Information
   - For any questions or concerns, please contact us at support@soyabnandhla.me.

3. Services Provided
   - ShipFast Guide provides JavaScript documentation to help entrepreneurs launch their startups faster. Users can purchase packages that allow them to download code for app creation.

4. Ownership and Use of Code
   - Users who purchase packages own the downloaded code. However, reselling the code is strictly prohibited.
   - Users may request a full refund within 14 days of purchase.

5. Data Collection
   - We collect personal data, including your name, email, and payment information.
   - We also collect non-personal data through web cookies. For more details, please refer to our Privacy Policy (https://shipfast.guide/privacy-policy).

6. Governing Law
   - These Terms & Services are governed by the laws of the United Kingdom.

7. Updates to the Terms
   - We may update these Terms & Services from time to time. Users will be notified of any changes via email.

By using ShipFast Guide, you acknowledge that you have read, understood, and agree to these Terms & Services.

ShipFast Guide`}
                </pre>
            </div>
        </main>
    );
};

export default TOS;
