import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />

      <main className="flex-grow bg-background py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-stone max-w-none">
            <h1 className="font-serif text-4xl font-bold text-primary mb-6">
              Privacy Policy
            </h1>
            <p className="text-foreground/80 mb-6">
              Last updated: June 21, 2026
            </p>
            <p className="text-foreground/80 mb-4">
              This Privacy Policy describes Our policies and procedures on the
              collection, use and disclosure of Your information when You use
              the Service and tells You about Your privacy rights and how the
              law protects You.
            </p>
            <p className="text-foreground/80 mb-8">
              We use Your Personal Data to provide and improve the Service. By
              using the Service, You agree to the collection and use of
              information in accordance with this Privacy Policy.
            </p>

            <h2 className="font-serif text-2xl font-bold text-primary mt-10 mb-4">
              Interpretation and Definitions
            </h2>
            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Interpretation
            </h3>
            <p className="text-foreground/80 mb-4">
              The words whose initial letters are capitalized have meanings
              defined under the following conditions. The following definitions
              shall have the same meaning regardless of whether they appear in
              singular or in plural.
            </p>

            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Definitions
            </h3>
            <p className="text-foreground/80 mb-4">
              For the purposes of this Privacy Policy:
            </p>
            <ul className="list-disc pl-6 space-y-4 text-foreground/80 mb-8">
              <li>
                <strong>Account</strong> means a unique account created for You
                to access our Service or parts of our Service.
              </li>
              <li>
                <strong>Affiliate</strong> means an entity that controls, is
                controlled by, or is under common control with a party, where
                "control" means ownership of 50% or more of the shares, equity
                interest or other securities entitled to vote for election of
                directors or other managing authority.
              </li>
              <li>
                <strong>Business</strong>, for the purpose of CCPA/CPRA, refers
                to the Company as the legal entity that collects Consumers'
                personal information and determines the purposes and means of
                the processing of Consumers' personal information, or on behalf
                of which such information is collected and that alone, or
                jointly with others, determines the purposes and means of the
                processing of consumers' personal information, that does
                business in the State of California.
              </li>
              <li>
                <strong>CCPA</strong> and/or <strong>CPRA</strong> refers to the
                California Consumer Privacy Act (the "CCPA") as amended by the
                California Privacy Rights Act of 2020 (the "CPRA").
              </li>
              <li>
                <strong>Company</strong> (referred to as either "the Company",
                "We", "Us" or "Our" in this Privacy Policy) refers to Revival
                Health Collective PLLC, Travis County, Texas.
              </li>
              <li>
                <strong>Consumer</strong>, for the purpose of the CCPA/CPRA,
                means a natural person who is a California resident. A resident,
                as defined in the law, includes (1) every individual who is in
                the USA for other than a temporary or transitory purpose, and
                (2) every individual who is domiciled in the USA who is outside
                the USA for a temporary or transitory purpose.
              </li>
              <li>
                <strong>Cookies</strong> are small files that are placed on Your
                computer, mobile device or any other device by a website,
                containing the details of Your browsing history on that website
                among its many uses.
              </li>
              <li>
                <strong>Country</strong> refers to: Texas, United States
              </li>
              <li>
                <strong>Device</strong> means any device that can access the
                Service such as a computer, a cell phone or a digital tablet.
              </li>
              <li>
                <strong>Do Not Track</strong> (DNT) is a concept that has been
                promoted by US regulatory authorities, in particular the U.S.
                Federal Trade Commission (FTC), for the Internet industry to
                develop and implement a mechanism for allowing internet users to
                control the tracking of their online activities across websites.
              </li>
              <li>
                <strong>Personal Data</strong> (or "Personal Information") is
                any information that relates to an identified or identifiable
                individual.
                <br />
                <br />
                For the purposes of the CCPA/CPRA, Personal Data means any
                information that identifies, relates to, describes or is capable
                of being associated with, or could reasonably be linked,
                directly or indirectly, with You.
                <br />
                <br />
                We use "Personal Data" and "Personal Information"
                interchangeably unless a law uses a specific term.
              </li>
              <li>
                <strong>Service</strong> refers to the Website.
              </li>
              <li>
                <strong>Service Provider</strong> means any natural or legal
                person who processes the data on behalf of the Company. It
                refers to third-party companies or individuals employed by the
                Company to facilitate the Service, to provide the Service on
                behalf of the Company, to perform services related to the
                Service or to assist the Company in analyzing how the Service is
                used.
              </li>
              <li>
                <strong>Usage Data</strong> refers to data collected
                automatically, either generated by the use of the Service or
                from the Service infrastructure itself (for example, the
                duration of a page visit).
              </li>
              <li>
                <strong>Website</strong> refers to Revival Health Collective,
                accessible from{" "}
                <a
                  href="http://www.revivalhealthco.com"
                  rel="external nofollow noopener"
                  target="_blank"
                  className="text-accent hover:underline"
                >
                  http://www.revivalhealthco.com
                </a>
                .
              </li>
              <li>
                <strong>You</strong> means the individual accessing or using the
                Service, or the company, or other legal entity on behalf of
                which such individual is accessing or using the Service, as
                applicable.
              </li>
            </ul>

            <h2 className="font-serif text-2xl font-bold text-primary mt-10 mb-4">
              Collecting and Using Your Personal Data
            </h2>
            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Types of Data Collected
            </h3>

            <h4 className="font-bold text-lg text-primary mt-4 mb-2">
              Personal Data
            </h4>
            <p className="text-foreground/80 mb-4">
              While using Our Service, We may ask You to provide Us with certain
              personally identifiable information that can be used to contact or
              identify You. Personally identifiable information may include, but
              is not limited to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80 mb-6">
              <li>Email address</li>
              <li>First name and last name</li>
              <li>Phone number</li>
            </ul>

            <h4 className="font-bold text-lg text-primary mt-4 mb-2">
              Usage Data
            </h4>
            <p className="text-foreground/80 mb-4">
              Usage Data is collected automatically when using the Service.
            </p>
            <p className="text-foreground/80 mb-4">
              Usage Data may include information such as Your Device's Internet
              Protocol address (e.g. IP address), browser type, browser version,
              the pages of our Service that You visit, the time and date of Your
              visit, the time spent on those pages, unique device identifiers
              and other diagnostic data.
            </p>
            <p className="text-foreground/80 mb-4">
              When You access the Service by or through a mobile device, We may
              collect certain information automatically, including, but not
              limited to, the type of mobile device You use, Your mobile
              device's unique ID, the IP address of Your mobile device, Your
              mobile operating system, the type of mobile Internet browser You
              use, unique device identifiers and other diagnostic data.
            </p>
            <p className="text-foreground/80 mb-6">
              We may also collect information that Your browser sends whenever
              You visit Our Service or when You access the Service by or through
              a mobile device.
            </p>

            <h4 className="font-bold text-lg text-primary mt-4 mb-2">
              Tracking Technologies and Cookies
            </h4>
            <p className="text-foreground/80 mb-4">
              We use Cookies and similar tracking technologies to track the
              activity on Our Service and store certain information. Tracking
              technologies We use include beacons, tags, and scripts to collect
              and track information and to improve and analyze Our Service. The
              technologies We use may include:
            </p>
            <ul className="list-disc pl-6 space-y-4 text-foreground/80 mb-6">
              <li>
                <strong>Cookies or Browser Cookies.</strong> A cookie is a small
                file placed on Your Device. You can instruct Your browser to
                refuse all Cookies or to indicate when a Cookie is being sent.
                However, if You do not accept Cookies, You may not be able to
                use some parts of our Service.
              </li>
              <li>
                <strong>Web Beacons.</strong> Certain sections of our Service
                and our emails may contain small electronic files known as web
                beacons (also referred to as clear gifs, pixel tags, and
                single-pixel gifs) that permit the Company, for example, to
                count users who have visited those pages or opened an email and
                for other related website statistics (for example, recording the
                popularity of a certain section and verifying system and server
                integrity).
              </li>
            </ul>
            <p className="text-foreground/80 mb-4">
              Cookies can be "Persistent" or "Session" Cookies. Persistent
              Cookies remain on Your personal computer or mobile device when You
              go offline, while Session Cookies are deleted as soon as You close
              Your web browser.
            </p>
            <p className="text-foreground/80 mb-4">
              Where required by law, we use non-essential cookies (such as
              analytics, advertising, and remarketing cookies) only with Your
              consent. You can withdraw or change Your consent at any time using
              Our cookie preferences tool (if available) or through Your
              browser/device settings. Withdrawing consent does not affect the
              lawfulness of processing based on consent before its withdrawal.
            </p>
            <p className="text-foreground/80 mb-4">
              We use both Session and Persistent Cookies for the purposes set
              out below:
            </p>
            <ul className="list-disc pl-6 space-y-4 text-foreground/80 mb-8">
              <li>
                <strong>Necessary / Essential Cookies</strong>
                <p>
                  Type: Session Cookies
                  <br />
                  Administered by: Us
                  <br />
                  Purpose: These Cookies are essential to provide You with
                  services available through the Website and to enable You to
                  use some of its features. They help to authenticate users and
                  prevent fraudulent use of user accounts. Without these
                  Cookies, the services that You have asked for cannot be
                  provided, and We only use these Cookies to provide You with
                  those services.
                </p>
              </li>
              <li>
                <strong>Cookies Policy / Notice Acceptance Cookies</strong>
                <p>
                  Type: Persistent Cookies
                  <br />
                  Administered by: Us
                  <br />
                  Purpose: These Cookies identify if users have accepted the use
                  of cookies on the Website.
                </p>
              </li>
              <li>
                <strong>Functionality Cookies</strong>
                <p>
                  Type: Persistent Cookies
                  <br />
                  Administered by: Us
                  <br />
                  Purpose: These Cookies allow Us to remember choices You make
                  when You use the Website, such as remembering your login
                  details or language preference. The purpose of these Cookies
                  is to provide You with a more personal experience and to avoid
                  You having to re-enter your preferences every time You use the
                  Website.
                </p>
              </li>
            </ul>
            <p className="text-foreground/80 mb-8">
              For more information about the cookies we use and your choices
              regarding cookies, please visit our Cookies Policy or the Cookies
              section of Our Privacy Policy.
            </p>

            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Use of Your Personal Data
            </h3>
            <p className="text-foreground/80 mb-4">
              The Company may use Personal Data for the following purposes:
            </p>
            <ul className="list-disc pl-6 space-y-4 text-foreground/80 mb-6">
              <li>
                <strong>To provide and maintain our Service</strong>, including
                to monitor the usage of our Service.
              </li>
              <li>
                <strong>To manage Your Account:</strong> to manage Your
                registration as a user of the Service. The Personal Data You
                provide can give You access to different functionalities of the
                Service that are available to You as a registered user.
              </li>
              <li>
                <strong>For the performance of a contract:</strong> the
                development, compliance and undertaking of the purchase contract
                for the products, items or services You have purchased or of any
                other contract with Us through the Service.
              </li>
              <li>
                <strong>To contact You:</strong> To contact You by email,
                telephone calls, SMS, or other equivalent forms of electronic
                communication, such as a mobile application's push notifications
                regarding updates or informative communications related to the
                functionalities, products or contracted services, including the
                security updates, when necessary or reasonable for their
                implementation.
              </li>
              <li>
                <strong>To provide You</strong> with news, special offers, and
                general information about other goods, services and events which
                We offer that are similar to those that you have already
                purchased or inquired about unless You have opted not to receive
                such information.
              </li>
              <li>
                <strong>To manage Your requests:</strong> To attend and manage
                Your requests to Us.
              </li>
              <li>
                <strong>For business transfers:</strong> We may use Your
                Personal Data to evaluate or conduct a merger, divestiture,
                restructuring, reorganization, dissolution, or other sale or
                transfer of some or all of Our assets, whether as a going
                concern or as part of bankruptcy, liquidation, or similar
                proceeding, in which Personal Data held by Us about our Service
                users is among the assets transferred.
              </li>
              <li>
                <strong>For other purposes:</strong> We may use Your information
                for other purposes, such as data analysis, identifying usage
                trends, determining the effectiveness of our promotional
                campaigns and to evaluate and improve our Service, products,
                services, marketing and your experience.
              </li>
            </ul>
            <p className="text-foreground/80 mb-4">
              We may share Your Personal Data in the following situations:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80 mb-8">
              <li>
                <strong>With Service Providers:</strong> We may share Your
                Personal Data with Service Providers to monitor and analyze the
                use of our Service, for payment processing, to contact You.
              </li>
              <li>
                <strong>For business transfers:</strong> We may share or
                transfer Your Personal Data in connection with, or during
                negotiations of, any merger, sale of Company assets, financing,
                or acquisition of all or a portion of Our business to another
                company.
              </li>
              <li>
                <strong>With Affiliates:</strong> We may share Your Personal
                Data with Our affiliates, in which case we will require those
                affiliates to honor this Privacy Policy. Affiliates include Our
                parent company and any other subsidiaries, joint venture
                partners or other companies that We control or that are under
                common control with Us.
              </li>
              <li>
                <strong>With business partners:</strong> We may share Your
                Personal Data with Our business partners to offer You certain
                products, services or promotions.
              </li>
              <li>
                <strong>With other users:</strong> If Our Service offers public
                areas, when You share Personal Data or otherwise interact in the
                public areas with other users, such information may be viewed by
                all users and may be publicly distributed outside.
              </li>
              <li>
                <strong>With Your consent:</strong> We may disclose Your
                Personal Data for any other purpose with Your consent.
              </li>
            </ul>

            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Retention of Your Personal Data
            </h3>
            <p className="text-foreground/80 mb-4">
              The Company will retain Your Personal Data only for as long as is
              necessary for the purposes set out in this Privacy Policy. We will
              retain and use Your Personal Data to the extent necessary to
              comply with our legal obligations (for example, if We are required
              to retain Your data to comply with applicable laws), resolve
              disputes, and enforce our legal agreements and policies.
            </p>
            <p className="text-foreground/80 mb-4">
              Where possible, We apply shorter retention periods and/or reduce
              identifiability by deleting, aggregating, or anonymizing data.
              Unless otherwise stated, the retention periods below are maximum
              periods ("up to") and We may delete or anonymize data sooner when
              it is no longer needed for the relevant purpose. We apply
              different retention periods to different categories of Personal
              Data based on the purpose of processing and legal obligations:
            </p>
            <ul className="list-disc pl-6 space-y-4 text-foreground/80 mb-6">
              <li>
                Account Information
                <ul className="list-circle pl-6 mt-2 space-y-2">
                  <li>
                    User Accounts: retained for the duration of your account
                    relationship plus up to 24 months after account closure to
                    handle any post-termination issues or resolve disputes.
                  </li>
                </ul>
              </li>
              <li>
                Customer Support Data
                <ul className="list-circle pl-6 mt-2 space-y-2">
                  <li>
                    Support tickets and correspondence: up to 24 months from the
                    date of ticket closure to resolve follow-up inquiries, track
                    service quality, and defend against potential legal claims
                  </li>
                  <li>
                    Chat transcripts: up to 24 months for quality assurance and
                    staff training purposes.
                  </li>
                </ul>
              </li>
              <li>
                Usage Data
                <ul className="list-circle pl-6 mt-2 space-y-2">
                  <li>
                    Website analytics data (cookies, IP addresses, device
                    identifiers): up to 24 months from the date of collection,
                    which allows us to analyze trends while respecting privacy
                    principles.
                  </li>
                  <li>
                    Server logs (IP addresses, access times): up to 24 months
                    for security monitoring and troubleshooting purposes.
                  </li>
                </ul>
              </li>
              <li>
                Marketing Data
                <ul className="list-circle pl-6 mt-2 space-y-2">
                  <li>
                    Email Marketing: retained until you unsubscribe or up to 24
                    months from your last engagement (last email opened or
                    clicked), whichever comes first.
                  </li>
                </ul>
              </li>
              <li>
                Financial and Transaction Data
                <ul className="list-circle pl-6 mt-2 space-y-2">
                  <li>
                    Payment information: credit/debit card details are not
                    stored on Our servers; they are processed by our Payment
                    Service Providers. We retain transaction records (invoice
                    details, purchase history, amounts) for up to 10 years from
                    the date of transaction to comply with tax laws and
                    financial regulations.
                  </li>
                  <li>
                    Billing and invoice records: up to 10 years to meet
                    accounting and tax compliance requirements.
                  </li>
                </ul>
              </li>
            </ul>
            <p className="text-foreground/80 mb-4">
              Usage Data is retained in accordance with the retention periods
              described above, and may be retained longer only where necessary
              for security, fraud prevention, or legal compliance.
            </p>
            <p className="text-foreground/80 mb-4">
              We may retain Personal Data beyond the periods stated above for
              different reasons:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80 mb-6">
              <li>
                Legal obligation: We are required by law to retain specific data
                (e.g., financial records for tax authorities).
              </li>
              <li>
                Legal claims: Data is necessary to establish, exercise, or
                defend legal claims.
              </li>
              <li>
                Your explicit request: You ask Us to retain specific
                information.
              </li>
              <li>
                Technical limitations: Data exists in backup systems that are
                scheduled for routine deletion.
              </li>
            </ul>
            <p className="text-foreground/80 mb-4">
              You may request information about how long We will retain Your
              Personal Data by contacting Us.
            </p>
            <p className="text-foreground/80 mb-4">
              When retention periods expire, We securely delete or anonymize
              Personal Data according to the following procedures:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80 mb-8">
              <li>
                Deletion: Personal Data is removed from Our systems and no
                longer actively processed.
              </li>
              <li>
                Backup retention: Residual copies may remain in encrypted
                backups for a limited period consistent with our backup
                retention schedule and are not restored except where necessary
                for security, disaster recovery, or legal compliance.
              </li>
              <li>
                Anonymization: In some cases, We convert Personal Data into
                anonymous statistical data that cannot be linked back to You.
                This anonymized data may be retained indefinitely for research
                and analytics.
              </li>
            </ul>

            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Transfer of Your Personal Data
            </h3>
            <p className="text-foreground/80 mb-4">
              Your information, including Personal Data, is processed at the
              Company's operating offices and in any other places where the
              parties involved in the processing are located. It means that this
              information may be transferred to — and maintained on — computers
              located outside of Your state, province, country or other
              governmental jurisdiction where the data protection laws may
              differ from those from Your jurisdiction.
            </p>
            <p className="text-foreground/80 mb-8">
              Where required by applicable law, We will ensure that
              international transfers of Your Personal Data are subject to
              appropriate safeguards and supplementary measures where
              appropriate. The Company will take all steps reasonably necessary
              to ensure that Your data is treated securely and in accordance
              with this Privacy Policy and no transfer of Your Personal Data
              will take place to an organization or a country unless there are
              adequate controls in place including the security of Your data and
              other personal information.
            </p>

            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Delete Your Personal Data
            </h3>
            <p className="text-foreground/80 mb-4">
              You have the right to delete or request that We assist in deleting
              the Personal Data that We have collected about You.
            </p>
            <p className="text-foreground/80 mb-4">
              Our Service may give You the ability to delete certain information
              about You from within the Service.
            </p>
            <p className="text-foreground/80 mb-4">
              You may update, amend, or delete Your information at any time by
              signing in to Your Account, if You have one, and visiting the
              account settings section that allows You to manage Your personal
              information. You may also contact Us to request access to,
              correct, or delete any Personal Data that You have provided to Us.
            </p>
            <p className="text-foreground/80 mb-8">
              Please note, however, that We may need to retain certain
              information when We have a legal obligation or lawful basis to do
              so.
            </p>

            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Disclosure of Your Personal Data
            </h3>
            <h4 className="font-bold text-lg text-primary mt-4 mb-2">
              Business Transactions
            </h4>
            <p className="text-foreground/80 mb-4">
              If the Company is involved in a merger, acquisition or asset sale,
              Your Personal Data may be transferred. We will provide notice
              before Your Personal Data is transferred and becomes subject to a
              different Privacy Policy.
            </p>

            <h4 className="font-bold text-lg text-primary mt-4 mb-2">
              Law Enforcement
            </h4>
            <p className="text-foreground/80 mb-4">
              Under certain circumstances, the Company may be required to
              disclose Your Personal Data if required to do so by law or in
              response to valid requests by public authorities (e.g. a court or
              a government agency).
            </p>

            <h4 className="font-bold text-lg text-primary mt-4 mb-2">
              Other Legal Requirements
            </h4>
            <p className="text-foreground/80 mb-4">
              The Company may disclose Your Personal Data in the good faith
              belief that such action is necessary to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80 mb-8">
              <li>Comply with a legal obligation</li>
              <li>Protect and defend the rights or property of the Company</li>
              <li>
                Prevent or investigate possible wrongdoing in connection with
                the Service
              </li>
              <li>
                Protect the personal safety of Users of the Service or the
                public
              </li>
              <li>Protect against legal liability</li>
            </ul>

            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Security of Your Personal Data
            </h3>
            <p className="text-foreground/80 mb-8">
              The security of Your Personal Data is important to Us, but
              remember that no method of transmission over the Internet, or
              method of electronic storage is 100% secure. While We strive to
              use commercially reasonable means to protect Your Personal Data,
              We cannot guarantee its absolute security.
            </p>

            <h2 className="font-serif text-2xl font-bold text-primary mt-10 mb-4">
              Detailed Information on the Processing of Your Personal Data
            </h2>
            <p className="text-foreground/80 mb-4">
              The Service Providers We use may have access to Your Personal
              Data. These third-party vendors collect, store, use, process and
              transfer information about Your activity on Our Service in
              accordance with their Privacy Policies.
            </p>

            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Email Marketing
            </h3>
            <p className="text-foreground/80 mb-4">
              We may use Your Personal Data to contact You with newsletters,
              marketing or promotional materials and other information that may
              be of interest to You. You may opt-out of receiving any, or all,
              of these communications from Us by following the unsubscribe link
              or instructions provided in any email We send or by contacting Us.
            </p>
            <p className="text-foreground/80 mb-4">
              We may use Email Marketing Service Providers to manage and send
              emails to You.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80 mb-8">
              <li>
                <strong>Our CRM Provider</strong>
                <p>
                  Their Privacy Policy can be viewed at{" "}
                  <a
                    href="https://www.leadconnectorhq.com/privacy-policy"
                    rel="external nofollow noopener"
                    target="_blank"
                    className="text-accent hover:underline"
                  >
                    https://www.leadconnectorhq.com/privacy-policy
                  </a>
                </p>
              </li>
            </ul>

            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Payments
            </h3>
            <p className="text-foreground/80 mb-4">
              We may provide paid products and/or services within the Service.
              In that case, we may use third-party services for payment
              processing (e.g. payment processors).
            </p>
            <p className="text-foreground/80 mb-4">
              We will not store or collect Your payment card details. That
              information is provided directly to Our third-party payment
              processors whose use of Your personal information is governed by
              their Privacy Policy. These payment processors adhere to the
              standards set by PCI-DSS as managed by the PCI Security Standards
              Council, which is a joint effort of brands like Visa, Mastercard,
              American Express and Discover. PCI-DSS requirements help ensure
              the secure handling of payment information.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80 mb-8">
              <li>
                <strong>Stripe</strong>
                <p>
                  Their Privacy Policy can be viewed at{" "}
                  <a
                    href="https://stripe.com/us/privacy"
                    rel="external nofollow noopener"
                    target="_blank"
                    className="text-accent hover:underline"
                  >
                    https://stripe.com/us/privacy
                  </a>
                </p>
              </li>
            </ul>

            <h2 className="font-serif text-2xl font-bold text-primary mt-10 mb-4">
              CCPA/CPRA Privacy Notice (California Privacy Rights)
            </h2>
            <p className="text-foreground/80 mb-8">
              This privacy notice section for California residents supplements
              the information contained in Our Privacy Policy and it applies
              solely to all visitors, users, and others who reside in the State
              of California.
            </p>

            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Categories of Personal Information Collected
            </h3>
            <p className="text-foreground/80 mb-4">
              We collect information that identifies, relates to, describes,
              references, is capable of being associated with, or could
              reasonably be linked, directly or indirectly, with a particular
              Consumer or Device. The following is a list of categories of
              personal information which We may collect or may have been
              collected from California residents within the last twelve (12)
              months.
            </p>
            <p className="text-foreground/80 mb-4">
              Please note that the categories and examples provided in the list
              below are those defined in the CCPA/CPRA. This does not mean that
              all examples of that category of personal information were in fact
              collected by Us, but reflects our good faith belief to the best of
              Our knowledge that some of that information from the applicable
              category may be and may have been collected. For example, certain
              categories of Personal Information would only be collected if You
              provided such personal information directly to Us.
            </p>
            <ul className="list-disc pl-6 space-y-4 text-foreground/80 mb-4">
              <li>
                <strong>Category A: Identifiers.</strong>
                <p>
                  Examples: A real name, alias, postal address, unique personal
                  identifier, online identifier, Internet Protocol address,
                  email address, account name, driver's license number, passport
                  number, or other similar identifiers.
                </p>
                <p>Collected: Yes.</p>
              </li>
              <li>
                <strong>
                  Category B: Personal information categories listed in the
                  California Customer Records statute (Cal. Civ. Code §
                  1798.80(e)).
                </strong>
                <p>
                  Examples: A name, signature, physical characteristics or
                  description, address, telephone number, passport number,
                  driver's license or state identification card number,
                  insurance policy number, education, employment, employment
                  history, bank account number, credit card number, debit card
                  number, or any other financial information, medical
                  information, or health insurance information.
                </p>
                <p>
                  Some personal information included in this category may
                  overlap with other categories.
                </p>
                <p>Collected: Yes.</p>
              </li>
              <li>
                <strong>
                  Category C: Protected classification characteristics under
                  California or federal law.
                </strong>
                <p>
                  Examples: Age (40 years or older), race, color, ancestry,
                  national origin, citizenship, religion or creed, marital
                  status, medical condition, physical or mental disability, sex
                  (including gender, gender identity, gender expression,
                  pregnancy or childbirth and related medical conditions),
                  sexual orientation, veteran or military status, genetic
                  information (including familial genetic information).
                </p>
                <p>Collected: No.</p>
              </li>
              <li>
                <strong>Category D: Commercial information.</strong>
                <p>
                  Examples: Records of personal property, products or services
                  purchased, obtained, or considered, or other purchasing or
                  consuming histories or tendencies.
                </p>
                <p>Collected: Yes.</p>
              </li>
              <li>
                <strong>Category E: Biometric information.</strong>
                <p>
                  Examples: Genetic, physiological, behavioral, and biological
                  characteristics, or activity patterns used to extract a
                  template or other identifier or identifying information, such
                  as, fingerprints, faceprints, and voiceprints, iris or retina
                  scans, keystroke, gait, or other physical patterns, and sleep,
                  health, or exercise data.
                </p>
                <p>Collected: No.</p>
              </li>
              <li>
                <strong>
                  Category F: Internet or other similar network activity.
                </strong>
                <p>
                  Examples: Browsing history, search history, information on a
                  consumer's interaction with a website, application, or
                  advertisement.
                </p>
                <p>Collected: Yes.</p>
              </li>
              <li>
                <strong>Category G: Geolocation data.</strong>
                <p>
                  Examples: Approximate physical location, physical location or
                  movements.
                </p>
                <p>Collected: No.</p>
              </li>
              <li>
                <strong>Category H: Sensory data.</strong>
                <p>
                  Examples: Audio, electronic, visual, thermal, olfactory, or
                  similar information.
                </p>
                <p>Collected: No.</p>
              </li>
              <li>
                <strong>
                  Category I: Professional or employment-related information.
                </strong>
                <p>
                  Examples: Current or past job history or performance
                  evaluations.
                </p>
                <p>Collected: No.</p>
              </li>
              <li>
                <strong>
                  Category J: Non-public education information (per the Family
                  Educational Rights and Privacy Act (20 U.S.C. Section 1232g,
                  34 C.F.R. Part 99)).
                </strong>
                <p>
                  Examples: education records directly related to a student
                  maintained by an educational institution or party acting on
                  its behalf, such as grades, transcripts, class lists, student
                  schedules, student identification codes, student financial
                  information, or student disciplinary records.
                </p>
                <p>Collected: No.</p>
              </li>
              <li>
                <strong>
                  Category K: Inferences drawn from other personal information.
                </strong>
                <p>
                  Examples: Profile reflecting a person's preferences,
                  characteristics, psychological trends, predispositions,
                  behavior, attitudes, intelligence, abilities, and aptitudes.
                </p>
                <p>Collected: No.</p>
              </li>
              <li>
                <strong>Category L: Sensitive personal information.</strong>
                <p>
                  Examples: Government-issued identifying numbers, financial
                  account details, genetic data, precise geolocation, race or
                  ethnicity, religious or philosophical beliefs, union
                  membership, mail, email, text messages, biometric data, health
                  data, and sexual orientation or sex life.
                </p>
                <p>Collected: No.</p>
              </li>
            </ul>
            <p className="text-foreground/80 mb-4">
              Under CCPA/CPRA, Personal Information does not include:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80 mb-8">
              <li>Publicly available information from government records</li>
              <li>Deidentified or aggregated consumer information</li>
              <li>
                Information excluded from the CCPA/CPRA's scope, such as:
                <ul className="list-circle pl-6 mt-2 space-y-2">
                  <li>
                    Health or medical information covered by the Health
                    Insurance Portability and Accountability Act of 1996 (HIPAA)
                    and the California Confidentiality of Medical Information
                    Act (CMIA) or clinical trial data
                  </li>
                  <li>
                    Personal Information covered by certain sector-specific
                    privacy laws, including the Fair Credit Reporting Act
                    (FRCA), the Gramm-Leach-Bliley Act (GLBA) or California
                    Financial Information Privacy Act (FIPA), and the Driver's
                    Privacy Protection Act of 1994
                  </li>
                </ul>
              </li>
            </ul>

            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Sources of Personal Information
            </h3>
            <p className="text-foreground/80 mb-4">
              We obtain the categories of personal information listed above from
              the following categories of sources:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80 mb-8">
              <li>
                <strong>Directly from You</strong>. For example, from the forms
                You complete on our Service, preferences You express or provide
                through our Service, or from Your purchases on our Service.
              </li>
              <li>
                <strong>Indirectly from You</strong>. For example, from
                observing Your activity on our Service.
              </li>
              <li>
                <strong>Automatically from You</strong>. For example, through
                cookies We or our Service Providers set on Your Device as You
                navigate through our Service.
              </li>
              <li>
                <strong>From Service Providers</strong>. For example,
                third-party vendors for payment processing, or other third-party
                vendors that We use to provide the Service to You.
              </li>
            </ul>

            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Use of Personal Information
            </h3>
            <p className="text-foreground/80 mb-4">
              We may use or disclose personal information We collect for
              "business purposes" or "commercial purposes" (as defined under the
              CCPA/CPRA), which may include the following examples:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80 mb-4">
              <li>To operate our Service and provide You with Our Service.</li>
              <li>
                To provide You with support and to respond to Your inquiries,
                including to investigate and address Your concerns and monitor
                and improve our Service.
              </li>
              <li>
                To fulfill or meet the reason You provided the information. For
                example, if You share Your contact information to ask a question
                about our Service, We will use that personal information to
                respond to Your inquiry. If You provide Your personal
                information to purchase a product or service, We will use that
                information to process Your payment and facilitate delivery.
              </li>
              <li>
                To respond to law enforcement requests and as required by
                applicable law, court order, or governmental regulations.
              </li>
              <li>
                As described to You when collecting Your personal information or
                as otherwise set forth in the CCPA/CPRA.
              </li>
              <li>For internal administrative and auditing purposes.</li>
              <li>
                To detect security incidents and protect against malicious,
                deceptive, fraudulent or illegal activity, including, when
                necessary, to prosecute those responsible for such activities.
              </li>
              <li>
                Other purposes consistent with the context in which the
                information was collected, or as otherwise disclosed to You at
                the time of collection.
              </li>
            </ul>
            <p className="text-foreground/80 mb-4">
              Please note that the examples provided above are illustrative and
              not intended to be exhaustive. For more details on how we use this
              information, please refer to the "Use of Your Personal
              Information" section.
            </p>
            <p className="text-foreground/80 mb-8">
              If We decide to collect additional categories of personal
              information or use the personal information We collected for
              materially different, unrelated, or incompatible purposes, We will
              update this Privacy Policy.
            </p>

            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Disclosure of Personal Information
            </h3>
            <p className="text-foreground/80 mb-4">
              We may use or disclose and may have used or disclosed in the last
              twelve (12) months the following categories of personal
              information for business or commercial purposes:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80 mb-4">
              <li>Category A: Identifiers</li>
              <li>
                Category B: Personal information categories listed in the
                California Customer Records statute (Cal. Civ. Code §
                1798.80(e))
              </li>
              <li>Category D: Commercial information</li>
              <li>Category F: Internet or other similar network activity</li>
            </ul>
            <p className="text-foreground/80 mb-4">
              Please note that the categories listed above are those defined in
              the CCPA/CPRA. This does not mean that all examples of that
              category of personal information were in fact disclosed, but
              reflects our good faith belief to the best of our knowledge that
              some of that information from the applicable category may be and
              may have been disclosed.
            </p>
            <p className="text-foreground/80 mb-8">
              When We disclose Personal Information for a business purpose or a
              commercial purpose, We enter a contract that describes the purpose
              and requires the recipient to both keep that personal information
              confidential and not use it for any purpose except performing the
              contract.
            </p>

            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Sharing of Personal Information
            </h3>
            <p className="text-foreground/80 mb-4">
              We may share, and have shared in the last twelve (12) months, Your
              personal information identified in the above categories with the
              following categories of third parties:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80 mb-8">
              <li>Service Providers</li>
              <li>Payment processors</li>
              <li>Our affiliates</li>
              <li>Our business partners</li>
              <li>
                Third-party vendors to whom You or Your agents authorize Us to
                disclose Your personal information in connection with products
                or services We provide to You
              </li>
            </ul>

            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Sale of Personal Information
            </h3>
            <p className="text-foreground/80 mb-4">
              As defined in the CCPA/CPRA, "sell" and "sale" mean selling,
              renting, releasing, disclosing, disseminating, making available,
              transferring, or otherwise communicating orally, in writing, or by
              electronic or other means, a Consumer's personal information by
              the Business to a third party for valuable consideration. This
              means that We may have received some kind of benefit in return for
              sharing personal information, but not necessarily a monetary
              benefit.
            </p>
            <p className="text-foreground/80 mb-4">
              We do not "sell" or "share" information as most people would
              commonly understand these terms – meaning We do not, and will not,
              disclose Your Personal Information in direct exchange for money or
              some other form of payment.
            </p>
            <p className="text-foreground/80 mb-4">
              We may disclose or may have disclosed in the last twelve (12)
              months the following categories in a manner that may be considered
              a "sale" or "sharing" as defined in CCPA/CPRA:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80 mb-4">
              <li>Category A: Identifiers</li>
              <li>
                Category B: Personal information categories listed in the
                California Customer Records statute (Cal. Civ. Code §
                1798.80(e))
              </li>
              <li>Category D: Commercial information</li>
              <li>Category F: Internet or other similar network activity</li>
            </ul>
            <p className="text-foreground/80 mb-8">
              Please note that the categories listed above are those defined in
              the CCPA/CPRA. This does not mean that all examples of that
              category of personal information were in fact sold, but reflects
              our good faith belief to the best of Our knowledge that some of
              that information from the applicable category may be and may have
              been shared for value in return.
            </p>

            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Retention of Personal Information
            </h3>
            <p className="text-foreground/80 mb-4">
              We retain California residents' Personal Information for as long
              as reasonably necessary to achieve the purposes described in this
              Privacy Policy (including the purposes disclosed in this CCPA/CPRA
              notice), taking into account: (i) how long we need the information
              to provide and maintain the Service and Your Account; (ii) whether
              You have requested deletion (subject to applicable exceptions);
              (iii) Our legal, tax, accounting, and regulatory obligations; (iv)
              security, fraud prevention, and abuse monitoring needs; and (v)
              the time periods needed to resolve disputes and enforce Our
              agreements.
            </p>
            <p className="text-foreground/80 mb-8">
              Specific retention periods for major data categories are described
              in the "Retention of Your Personal Information" section of Our
              Privacy Policy, and We may retain certain information longer where
              required or permitted by law (for example, to comply with
              recordkeeping obligations or to establish, exercise, or defend
              legal claims).
            </p>

            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Sale of Personal Information of Minors Under 16 Years of Age
            </h3>
            <p className="text-foreground/80 mb-4">
              We do not knowingly collect personal information from minors under
              the age of 16 through our Service, although certain third-party
              websites that We link to may do so. These third-party websites
              have their own terms of use and privacy policies and We encourage
              parents and legal guardians to monitor their children's Internet
              usage and instruct their children to never provide information on
              other websites without their permission.
            </p>
            <p className="text-foreground/80 mb-4">
              We do not sell the Personal Information of Consumers We actually
              know are less than 16 years of age, unless We receive affirmative
              authorization (the "right to opt-in") from the parent or guardian
              of a Consumer less than 16 years of age. Consumers who opt-in to
              the sale of personal information may opt-out of future sales at
              any time. To exercise the right to opt-out, You (or Your
              authorized representative) may submit a request to Us by
              contacting Us.
            </p>
            <p className="text-foreground/80 mb-8">
              If You have reason to believe that a child under the age of 16 has
              provided Us with personal information, please contact Us with
              sufficient detail to enable Us to delete that information.
            </p>

            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Your Rights Under the CCPA/CPRA
            </h3>
            <p className="text-foreground/80 mb-4">
              The CCPA/CPRA provides California residents with specific rights
              regarding their personal information. If You are a resident of
              California, You have the following rights:
            </p>
            <ul className="list-disc pl-6 space-y-4 text-foreground/80 mb-8">
              <li>
                <strong>The right to notice.</strong> You have the right to be
                notified which categories of Personal Information are being
                collected and the purposes for which the Personal Information is
                being used.
              </li>
              <li>
                <strong>The right to know/access.</strong> Under CCPA/CPRA, You
                have the right to request that We disclose information to You
                about Our collection, use, sale, disclosure for business
                purposes and share of personal information. Once We receive and
                confirm Your request, We will disclose to You:
                <ul className="list-circle pl-6 mt-2 space-y-2">
                  <li>
                    The categories of personal information We collected about
                    You
                  </li>
                  <li>
                    The categories of sources for the personal information We
                    collected about You
                  </li>
                  <li>
                    Our business or commercial purposes for collecting or
                    selling that personal information
                  </li>
                  <li>
                    The categories of third parties with whom We share that
                    personal information
                  </li>
                  <li>
                    The specific pieces of personal information We collected
                    about You
                  </li>
                  <li>
                    If we sold Your personal information or disclosed Your
                    personal information for a business purpose, We will
                    disclose to You:
                    <ul className="list-square pl-6 mt-2 space-y-2">
                      <li>
                        The categories of personal information categories sold
                      </li>
                      <li>
                        The categories of personal information categories
                        disclosed
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>
              <li>
                <strong>
                  The right to say no to the sale or sharing of Personal
                  Information (opt-out).
                </strong>{" "}
                You have the right to direct Us to not sell Your personal
                information. To submit an opt-out request, please see the "Do
                Not Sell or Share My Personal Information" section or contact
                Us.
              </li>
              <li>
                <strong>The right to correct Personal Information.</strong> You
                have the right to correct or rectify any inaccurate personal
                information about You that We collected. Once We receive and
                confirm Your request, We will use commercially reasonable
                efforts to correct (and direct our Service Providers to correct)
                Your personal information, unless an exception applies.
              </li>
              <li>
                <strong>
                  The right to limit use and disclosure of sensitive Personal
                  Information.
                </strong>{" "}
                You have the right to request to limit the use or disclosure of
                certain sensitive personal information We collected about You,
                unless an exception applies. To submit, please see the "Limit
                the Use or Disclosure of My Sensitive Personal Information"
                section or contact Us.
              </li>
              <li>
                <strong>The right to delete Personal Information.</strong> You
                have the right to request the deletion of Your Personal
                Information under certain circumstances, subject to certain
                exceptions. Once We receive and confirm Your request, We will
                delete (and direct Our Service Providers to delete) Your
                personal information from our records, unless an exception
                applies. We may deny Your deletion request if retaining the
                information is necessary for Us or Our Service Providers to:
                <ul className="list-circle pl-6 mt-2 space-y-2">
                  <li>
                    Complete the transaction for which We collected the personal
                    information, provide a good or service that You requested,
                    take actions reasonably anticipated within the context of
                    our ongoing business relationship with You, or otherwise
                    perform our contract with You.
                  </li>
                  <li>
                    Detect security incidents, protect against malicious,
                    deceptive, fraudulent, or illegal activity, or prosecute
                    those responsible for such activities.
                  </li>
                  <li>
                    Debug products to identify and repair errors that impair
                    existing intended functionality.
                  </li>
                  <li>
                    Exercise free speech, ensure the right of another consumer
                    to exercise their free speech rights, or exercise another
                    right provided for by law.
                  </li>
                  <li>
                    Comply with the California Electronic Communications Privacy
                    Act (Cal. Penal Code § 1546 et. seq.).
                  </li>
                  <li>
                    Engage in public or peer-reviewed scientific, historical, or
                    statistical research in the public interest that adheres to
                    all other applicable ethics and privacy laws, when the
                    information's deletion may likely render impossible or
                    seriously impair the research's achievement, if You
                    previously provided informed consent.
                  </li>
                  <li>
                    Enable solely internal uses that are reasonably aligned with
                    consumer expectations based on Your relationship with Us.
                  </li>
                  <li>Comply with a legal obligation.</li>
                  <li>
                    Make other internal and lawful uses of that information that
                    are compatible with the context in which You provided it.
                  </li>
                </ul>
              </li>
              <li>
                <strong>The right not to be discriminated against.</strong> You
                have the right not to be discriminated against for exercising
                any of Your consumer's rights, including by:
                <ul className="list-circle pl-6 mt-2 space-y-2">
                  <li>Denying goods or services to You</li>
                  <li>
                    Charging different prices or rates for goods or services,
                    including the use of discounts or other benefits or imposing
                    penalties
                  </li>
                  <li>
                    Providing a different level or quality of goods or services
                    to You
                  </li>
                  <li>
                    Suggesting that You will receive a different price or rate
                    for goods or services or a different level or quality of
                    goods or services
                  </li>
                </ul>
              </li>
            </ul>

            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Exercising Your CCPA/CPRA Data Protection Rights
            </h3>
            <p className="text-foreground/80 mb-4">
              Please see the "Do Not Sell or Share My Personal Information"
              section and "Limit the Use or Disclosure of My Sensitive Personal
              Information" section for more information on how to opt out and
              limit the use of sensitive information collected.
            </p>
            <p className="text-foreground/80 mb-4">
              Additionally, in order to exercise any of Your rights under the
              CCPA/CPRA, and if You are a California resident, You can contact
              Us:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80 mb-4">
              <li>By email: hello@revivalhealthco.com</li>
            </ul>
            <p className="text-foreground/80 mb-4">
              Only You, or a person registered with the California Secretary of
              State that You authorize to act on Your behalf, may make a
              verifiable request related to Your personal information.
            </p>
            <p className="text-foreground/80 mb-4">Your request to Us must:</p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80 mb-4">
              <li>
                Provide sufficient information that allows Us to reasonably
                verify You are the person about whom We collected Personal
                Information or an authorized representative
              </li>
              <li>
                Describe Your request with sufficient detail that allows Us to
                properly understand, evaluate, and respond to it
              </li>
            </ul>
            <p className="text-foreground/80 mb-4">
              We cannot respond to Your request or provide You with the required
              information if We cannot:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80 mb-4">
              <li>Verify Your identity or authority to make the request</li>
              <li>And confirm that the personal information relates to You</li>
            </ul>
            <p className="text-foreground/80 mb-4">
              We will disclose and deliver the required information free of
              charge within 45 days of receiving Your verifiable request. The
              time period to provide the required information may be extended
              once by an additional 45 days when reasonably necessary and with
              prior notice.
            </p>
            <p className="text-foreground/80 mb-4">
              Any disclosures We provide will only cover the 12-month period
              preceding the verifiable request's receipt.
            </p>
            <p className="text-foreground/80 mb-8">
              For data portability requests, We will select a format to provide
              Your personal information that is readily usable and should allow
              You to transmit the information from one entity to another entity
              without hindrance.
            </p>

            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Do Not Sell or Share My Personal Information
            </h3>
            <p className="text-foreground/80 mb-4">
              As defined in the CCPA/CPRA, "sell" and "sale" mean selling,
              renting, releasing, disclosing, disseminating, making available,
              transferring, or otherwise communicating orally, in writing, or by
              electronic or other means, a Consumer's personal information by
              the Business to a third party for valuable consideration. This
              means that We may have received some kind of benefit in return for
              sharing personal information, but not necessarily a monetary
              benefit.
            </p>
            <p className="text-foreground/80 mb-8">
              You have the right to opt-out of the "sale" of Your personal
              information. Once We receive and confirm a verifiable consumer
              request from You, We will stop "selling" Your Personal
              Information. To exercise Your right to opt-out, please contact Us
              or follow the below instructions.
            </p>

            <h3 className="font-serif text-xl font-bold text-primary mt-6 mb-3">
              Limit the Use or Disclosure of My Sensitive Personal Information
            </h3>
            <p className="text-foreground/80 mb-4">
              If You are a California resident, You have the right to limit the
              use and disclosure of Your sensitive personal information to that
              use which is necessary to perform the services or provide the
              goods reasonably expected by an average consumer who requests such
              services or goods.
            </p>
            <p className="text-foreground/80 mb-4">
              We collect, use and disclose sensitive personal information in
              ways that are necessary to provide the Service. For more
              information on how We use Your personal information, please see
              the "Use of Your Personal Information" section or contact Us.
            </p>
            <p className="text-foreground/80 mb-8">
              To submit a request to limit the use or disclosure of sensitive
              personal information, please contact Us using the methods listed
              in the "Contact Us" section of Our Privacy Policy.
            </p>

            <h2 className="font-serif text-2xl font-bold text-primary mt-10 mb-4">
              "Do Not Track" Policy as Required by California Online Privacy
              Protection Act (CalOPPA)
            </h2>
            <p className="text-foreground/80 mb-4">
              Our Service does not respond to Do Not Track signals.
            </p>
            <p className="text-foreground/80 mb-8">
              However, some third-party websites do keep track of Your browsing
              activities. If You are visiting such websites, You can set Your
              preferences in Your web browser to inform websites that You do not
              want to be tracked. You can enable or disable DNT by visiting the
              preferences or settings page of Your web browser.
            </p>

            <h2 className="font-serif text-2xl font-bold text-primary mt-10 mb-4">
              Your California Privacy Rights (California's Shine the Light Law)
            </h2>
            <p className="text-foreground/80 mb-4">
              Under California Civil Code Section 1798 (California's Shine the
              Light Law), California residents with an established business
              relationship with Us can request information once a year about
              sharing their Personal Data with third parties for the third
              parties' direct marketing purposes.
            </p>
            <p className="text-foreground/80 mb-8">
              If You'd like to request more information under the California
              Shine the Light Law, and if You are a California resident, You can
              contact Us using the contact information provided below.
            </p>

            <h2 className="font-serif text-2xl font-bold text-primary mt-10 mb-4">
              California Privacy Rights for Minor Users (California Business and
              Professions Code Section 22581)
            </h2>
            <p className="text-foreground/80 mb-4">
              California Business and Professions Code Section 22581 allows
              California residents under the age of 18 who are registered users
              of online sites, services or applications to request and obtain
              removal of content or information they have publicly posted.
            </p>
            <p className="text-foreground/80 mb-4">
              To request removal of such data, and if You are a California
              resident, You can contact Us using the contact information
              provided below, and include the email address associated with Your
              Account.
            </p>
            <p className="text-foreground/80 mb-8">
              Be aware that Your request does not guarantee complete or
              comprehensive removal of content or information posted online and
              that the law may not permit or require removal in certain
              circumstances.
            </p>

            <h2 className="font-serif text-2xl font-bold text-primary mt-10 mb-4">
              Children's Privacy
            </h2>
            <p className="text-foreground/80 mb-4">
              Our Service does not address anyone under the age of 16. We do not
              knowingly collect personally identifiable information from anyone
              under the age of 16. If You are a parent or guardian and You are
              aware that Your child has provided Us with Personal Data, please
              contact Us. If We become aware that We have collected Personal
              Data from anyone under the age of 16 without verification of
              parental consent, We take steps to remove that information from
              Our servers.
            </p>
            <p className="text-foreground/80 mb-8">
              If We need to rely on consent as a legal basis for processing Your
              information and Your country requires consent from a parent, We
              may require Your parent's consent before We collect and use that
              information.
            </p>

            <h2 className="font-serif text-2xl font-bold text-primary mt-10 mb-4">
              Links to Other Websites
            </h2>
            <p className="text-foreground/80 mb-4">
              Our Service may contain links to other websites that are not
              operated by Us. If You click on a third-party link, You will be
              directed to that third-party's site. We strongly advise You to
              review the Privacy Policy of every site You visit.
            </p>
            <p className="text-foreground/80 mb-8">
              We have no control over and assume no responsibility for the
              content, privacy policies or practices of any third-party sites or
              services.
            </p>

            <h2 className="font-serif text-2xl font-bold text-primary mt-10 mb-4">
              Changes to This Privacy Policy
            </h2>
            <p className="text-foreground/80 mb-4">
              We may update Our Privacy Policy from time to time. We will notify
              You of any changes by posting the new Privacy Policy on this page.
            </p>
            <p className="text-foreground/80 mb-4">
              We will let You know via email and/or a prominent notice on Our
              Service, prior to the change becoming effective and update the
              "Last updated" date at the top of this Privacy Policy.
            </p>
            <p className="text-foreground/80 mb-8">
              You are advised to review this Privacy Policy periodically for any
              changes. Changes to this Privacy Policy are effective when they
              are posted on this page.
            </p>

            <h2 className="font-serif text-2xl font-bold text-primary mt-10 mb-4">
              Contact Us
            </h2>
            <p className="text-foreground/80 mb-4">
              If You have any questions about this Privacy Policy, You can
              contact Us:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80 mb-8">
              <li>By email: hello@revivalhealthco.com</li>
            </ul>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
