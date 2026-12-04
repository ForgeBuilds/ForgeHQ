export default function Legal() {
  return (
    <main className="legal-page">
      <div className="legal-shell">
        <article>
          <header>
            <p>Forge · Struct</p>
            <h1>End User License Agreement, Privacy Policy &amp; Terms of Service</h1>
            <p>
              Effective date: September 19, 2026
              <br />
              Last updated: December 4, 2026
            </p>
          </header>

          <section className="legal-summary">
            <h2>Plain-language summary</h2>
            <p>
              Struct is a local-first, agentic developer application. The client
              software is open source and licensed under the MIT License. Your local
              workspace, source files, local model activity, and local agent data are
              intended to remain on your device when you use purely local features.
            </p>
            <p>
              Struct connects to a Forge-operated backend for optional account
              management, cloud synchronization, encrypted storage of your own
              provider API keys, and certain AI-provider requests. Account and service
              information is processed by the backend so those features can function.
              Struct itself is free of charge — there is no subscription, paid plan,
              or paywall.
            </p>
            <p>
              If you use a cloud AI provider through Struct (including via OpenRouter
              or other supported providers), the request may pass through Forge
              infrastructure before being sent to the provider. Depending on the
              feature and configuration, this can include prompts, code context, tool
              results, model settings, request metadata, and an API key or provider
              credential.
            </p>
            <p>
              We use reasonable technical and organizational safeguards, but no online
              service, local application, storage system, provider, or security
              measure can be guaranteed to be completely secure. Do not submit secrets,
              regulated information, trade secrets, or confidential material unless you
              are authorized to do so and have accepted the relevant data-processing
              risks.
            </p>
            <p>
              By using the hosted backend or account features, you agree to the Terms
              of Service and Privacy Policy below. The open-source Struct client itself
              is governed by the MIT License.
            </p>
          </section>

          {/* 1. Software License (MIT) */}
          <section>
            <h2>1. Software License</h2>

            <p>
              The Struct client application and its source code are licensed under the
              MIT License. The full text of the license is available in the{" "}
              <code>LICENSE</code> file in the Struct GitHub repository
              (ForgeBuilds/Struct).
            </p>

            <p>
              In short, the MIT License permits you to use, copy, modify, merge,
              publish, distribute, sublicense, and/or sell copies of the software,
              subject only to including the copyright and permission notice. There is
              no restriction on reverse engineering, inspecting, or studying the
              software.
            </p>

            <p>
              The MIT License (and any other open-source licenses of third-party
              components) govern your rights in the software itself. The Terms of
              Service and Privacy Policy below apply primarily to your use of the
              hosted backend, accounts, cloud synchronization, and provider-routing
              features operated by Forge.
            </p>
          </section>

          {/* 2. Privacy Policy */}
          <section>
            <h2>2. Privacy Policy</h2>

            <p>
              This Privacy Policy describes how Forge (&quot;Forge,&quot;
              &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) collects, uses,
              discloses, and protects information in connection with Struct
              (&quot;Struct&quot; or the &quot;Application&quot;) and related backend
              services. Forge is the GitHub organization name used to host and
              organize Struct and related repositories; it is not, by this statement
              alone, a representation that Forge is a separate incorporated legal
              entity. The person or organization legally operating the service should
              be identified in the applicable account, commercial, or legal
              documentation.
            </p>

            <p>
              This policy applies to the Application, the account and service backend,
              provider-routing features, and any website or documentation that links
              to this policy. A feature-specific notice or consent screen may provide
              additional information. If it conflicts with this policy for a
              particular feature, the more specific notice controls for that feature.
            </p>

            <div>
              <h3>2.1 What data is local and what data is online</h3>
              <p>
                Struct uses two categories of processing:
              </p>
              <ul>
                <li>
                  <strong>Local processing</strong> occurs on your device and may
                  include opening workspaces, editing files, running a local model,
                  maintaining local agent history, executing local tools, and
                  recording local diagnostics.
                </li>
                <li>
                  <strong>Online processing</strong> occurs when you use account
                  management, cloud synchronization, stored provider keys,
                  backend-routed provider calls, or any other feature that requires
                  network communication with Forge systems or third parties.
                </li>
              </ul>
              <p>
                Local-first does not mean that every feature is offline. A local model
                can run without sending its prompt or workspace to a remote model
                provider, but account, cloud sync, and backend-routed AI features
                necessarily involve Forge systems and, where applicable, third-party
                systems. Review the feature description and network destination before
                using a feature with confidential content.
              </p>
            </div>

            <div>
              <h3>2.2 Information collected for accounts</h3>
              <p>
                To create, authenticate, secure, and maintain an account, we may
                collect and process information such as:
              </p>
              <ul>
                <li>Email address, username, account identifier, and profile information</li>
                <li>Authentication records, login events, session data, and security signals</li>
                <li>Account preferences, feature settings, and consent choices</li>
                <li>Account-status information and the date the account was created</li>
                <li>Communications that you send to support or through the service</li>
              </ul>
              <p>
                We use this information to provide account access, protect accounts,
                provide support, communicate service notices, prevent abuse, enforce
                our terms, and maintain the Application.
              </p>
            </div>

            <div>
              <h3>2.3 Information processed on your device</h3>
              <p>
                Depending on the features and permissions you use, Struct may create,
                read, modify, index, or otherwise process the following information
                locally:
              </p>
              <ul>
                <li>Source code, repositories, project files, and file paths</li>
                <li>Prompts, instructions, agent plans, and local conversation history</li>
                <li>Generated code, patches, build output, logs, and diagnostics</li>
                <li>Editor preferences, workspace settings, and local metadata</li>
                <li>Local model inputs, outputs, weights, caches, and runtime data</li>
                <li>Provider configuration and credentials stored at your direction</li>
                <li>Local app and tool configuration</li>
              </ul>
              <p>
                When you use a local model and do not invoke an online provider or
                backend feature, the model computation is intended to occur on your
                device. Local data can still be exposed by your operating system,
                backups, extensions, malware, device access, or other software
                installed on your device. Forge does not control the security of your
                local environment.
              </p>
            </div>

            <div>
              <h3>2.4 Backend-routed AI requests</h3>
              <p>
                Struct may use the Forge backend to call AI providers on your behalf
                or to manage the credentials required for those calls. Providers may
                include OpenRouter and other providers made available through Struct.
                When you invoke a backend-routed AI feature, the backend may receive
                or generate a request containing:
              </p>
              <ul>
                <li>Your account or session identifier</li>
                <li>Prompt text, selected files, code context, and conversation history</li>
                <li>Tool results, agent instructions, model settings, and requested actions</li>
                <li>IP address, timestamps, request identifiers, device information, and error data</li>
                <li>Provider API keys, access tokens, or other credentials needed to complete the call</li>
              </ul>
              <p>
                The actual payload depends on the provider, model, Struct
                configuration, and action you choose. A backend-routed request can
                leave your device even when your project itself is stored locally. Do
                not assume that selecting a provider in Struct makes the request local
                or private from that provider or from Forge.
              </p>
              <p>
                Third-party providers independently determine how they retain, review,
                use, secure, transfer, or delete requests. OpenRouter and each
                underlying model provider may have separate policies, routing behavior,
                subprocessors, and data-use controls. You are solely responsible for
                reviewing the applicable provider terms before sending confidential,
                regulated, personal, or customer information.
              </p>
            </div>

            <div>
              <h3>2.5 API keys and credentials</h3>
              <p>
                API keys, access tokens, OAuth tokens, SSH keys, environment
                variables, and similar credentials are sensitive information.
                Depending on the integration, a credential may be stored locally,
                transmitted to the Forge backend for protected provider calling, or
                passed to a provider. The relevant storage and transmission behavior
                should be disclosed in the integration interface.
              </p>
              <p>
                Forge uses reasonable safeguards intended to restrict unauthorized
                access to credentials and backend data. No storage or transmission
                method is guaranteed to be completely secure. You are solely
                responsible for using least-privilege keys, provider spending limits,
                separate development credentials, key rotation, and immediate
                revocation after suspected exposure. Never commit credentials to a
                repository or place them in source files, prompts, issue reports,
                screenshots, or logs.
              </p>
            </div>

            <div>
              <h3>2.6 Training, evaluation, and service improvement</h3>
              <p>
                Data collected through the Application or backend may be used for
                training, evaluation, abuse prevention, quality assurance, debugging,
                security analysis, and improvement of Struct and related services.
                Depending on the feature, this may include account and usage data,
                prompts, model responses, tool activity, request metadata, diagnostics,
                feedback, and provider-call records.
              </p>
              <p>
                Training or improvement processing may involve human or automated
                review, filtering, de-identification, aggregation, sampling, retention,
                and access by authorized service personnel or service providers. We
                attempt to apply safeguards appropriate to the data and purpose, but
                de-identification and security controls are not perfect and cannot
                guarantee that information will never be exposed, re-identified,
                misused, or accessed without authorization.
              </p>
              <p>
                <strong>
                  Do not submit trade secrets, passwords, API keys, personal
                  information, regulated data, or confidential source code for training
                  or improvement unless you have the right to do so and have accepted
                  the associated risks.
                </strong>{" "}
                Where Struct presents a separate training, feedback, or data-use
                choice, that choice controls the applicable collection and use for that
                feature.
              </p>
            </div>

            <div>
              <h3>2.7 Usage data, logs, and crash handling</h3>
              <p>
                The backend may collect service logs and operational metadata needed
                to authenticate accounts, route provider calls, measure usage,
                investigate abuse, troubleshoot failures, and improve reliability.
                This may include timestamps, request identifiers, feature usage, model
                and provider selections, response status, latency, IP address, device
                or application version, and error information.
              </p>
              <p>
                Struct may also include a local crash handler that records crash
                information on your device. The crash handler does not automatically
                make a local crash report available to Forge unless the product
                implementation expressly sends it. If you export or submit a crash
                report, log, screenshot, or diagnostic file, review and redact it
                first because it may contain file paths, prompts, code fragments,
                extension details, or other local context.
              </p>
            </div>

            <div>
              <h3>2.8 Network requests and third-party services</h3>
              <p>
                In addition to Forge systems, Struct may interact with services that
                you choose or that are required by a connected feature, including:
              </p>
              <ul>
                <li>AI model and inference providers, including OpenRouter where supported</li>
                <li>Git hosting, issue tracking, or source-control services</li>
                <li>Package registries, dependency indexes, and update services</li>
                <li>Documentation, browser, search, or web-fetch services</li>
                <li>Operating-system, runtime, and extension services</li>
              </ul>
              <p>
                These services are independent third parties. Their collection, use,
                retention, international transfer, and security practices are governed
                by their own notices and terms. Forge does not control a third
                party&apos;s processing after a request is delivered to that third
                party and is not responsible for their practices.
              </p>
            </div>

            <div>
              <h3>2.9 Retention and deletion</h3>
              <p>
                We retain account, security, service, provider, and training-related
                data for as long as reasonably necessary for the purposes described in
                this policy, to provide the service, comply with legal obligations,
                resolve disputes, enforce agreements, prevent abuse, maintain backups,
                and improve the service. Actual retention periods may differ by data
                type, provider, legal requirement, and operational need.
              </p>
              <p>
                You may be able to delete local project data directly from your device
                and may request account or service-data deletion through the available
                account controls or official support channel. Deletion may not
                immediately remove information from backups, security records,
                fraud-prevention systems, legal records, provider systems, or
                previously created de-identified or aggregated training materials
                where retention is permitted by law.
              </p>
              <p>
                Data sent to an external AI provider is also governed by that
                provider&apos;s retention and deletion controls. Forge may not be able
                to retrieve or delete information held by a provider that received a
                request.
              </p>
            </div>

            <div>
              <h3>2.10 Security and its limitations</h3>
              <p>
                Struct may use account authentication, authorization controls,
                approval prompts, workspace boundaries, command approval, file-diff
                review, protected credential handling, logging, monitoring, and other
                safeguards. Agentic actions that require approval are intended to be
                presented for your review before execution. These controls reduce risk
                but cannot guarantee that an agent, extension, dependency, script,
                model, provider, account, backend, or user-approved action will be
                safe, private, uninterrupted, or correct.
              </p>
              <p>
                You are solely responsible for using a supported operating system,
                applying security updates, protecting your account, enabling device
                security, reviewing agent actions and network destinations, restricting
                workspace permissions, checking generated code, sandboxing untrusted
                code, verifying package sources, and maintaining independent backups.
                Report suspected vulnerabilities privately through the official
                project channel when possible and do not include credentials in a
                report.
              </p>
            </div>

            <div>
              <h3>2.11 Children and sensitive information</h3>
              <p>
                Struct is a developer tool and is not directed to children under the
                age of 16 (or higher age as required by applicable law). We do not
                knowingly collect personal information from children. If you believe
                we have collected such information, contact us so we can delete it.
              </p>
              <p>
                Do not use Struct or its backend to process protected health
                information, payment-card data, government-classified information,
                export-controlled information, or other regulated data unless you have
                confirmed the required authorization, contracts, safeguards, provider
                configuration, and legal basis. Forge does not represent Struct as
                compliant with any particular regulatory framework (including HIPAA,
                PCI-DSS, FedRAMP, or similar) merely because safeguards are provided.
              </p>
            </div>

            <div>
              <h3>2.12 Privacy rights and requests</h3>
              <p>
                Depending on where you live and subject to applicable exceptions, you
                may have rights to request access, correction, deletion, restriction,
                portability, or objection regarding certain personal information.
                Requests may require account verification and may be limited by legal,
                security, provider, backup, or operational requirements. Submit
                requests through the official Struct support or repository channel
                listed below. Do not send passwords, API keys, or complete private
                repositories with a request.
              </p>
              <p>
                We will respond to verifiable requests within the timeframes required
                by applicable law. You may have the right to appeal certain decisions
                or lodge a complaint with a supervisory authority.
              </p>
            </div>

            <div>
              <h3>2.13 International transfers</h3>
              <p>
                Information we process may be transferred to, stored in, or processed
                in countries other than your country of residence, including the United
                States and other jurisdictions that may have different data protection
                laws. Where required, we implement appropriate safeguards for such
                transfers. By using the Application and backend, you acknowledge that
                your information may be transferred to and processed in these
                jurisdictions.
              </p>
            </div>
          </section>

          {/* 3. Terms of Service */}
          <section>
            <h2>3. Terms of Service</h2>

            <p>
              These Terms of Service (&quot;Terms&quot;) govern your use of the hosted
              backend, accounts, cloud synchronization, provider-routing features, and
              related services operated by Forge in connection with Struct. By creating
              an account or using any backend feature, you agree to these Terms. If you
              do not agree, do not use the hosted services.
            </p>
            <p>
              The open-source Struct client software remains governed by the MIT
              License (see Section 1). These Terms do not restrict rights granted by
              the MIT License with respect to the software itself.
            </p>
            <p>
              If you use Struct for an organization, you represent and warrant that you
              are authorized to accept these Terms on behalf of that organization, and
              &quot;you&quot; includes that organization.
            </p>

            <div>
              <h3>3.1 Accounts and account security</h3>
              <p>
                You must provide accurate information, keep your account information
                current, protect your credentials, and promptly report unauthorized
                access. You are solely responsible for all activity performed through
                your account unless applicable law provides otherwise. Do not share an
                account, bypass account controls, or create accounts to evade a
                restriction or security measure.
              </p>
            </div>

            <div>
              <h3>3.2 No subscription, no paywall</h3>
              <p>
                Struct is provided <strong>free of charge</strong>. There is no
                subscription, no paid plan, no paywall, and no in-app purchase or
                checkout. Forge does not process, collect, or store payment or card
                information.
              </p>
              <p>
                An account is required only for features that need a backend, such as
                sign-in, cloud synchronization, and encrypted storage of your own
                provider API keys. Local model execution and local app use work without
                an account. You can delete your synced data at any time subject to the
                retention limitations in the Privacy Policy.
              </p>
              <p>
                Free of charge does not mean unlimited use of third-party services.
                Hardware requirements, model availability, performance, and local
                storage requirements for local model execution are solely your
                responsibility.
              </p>
            </div>

            <div>
              <h3>3.3 Provider API calls and charges</h3>
              <p>
                If you connect an API provider, you authorize Struct and its backend
                to make the provider calls enabled by your configuration. You are
                solely responsible for having the necessary rights to use the provider,
                complying with its terms, and paying any provider charges associated
                with your account or credentials. A provider may change its models,
                pricing, limits, availability, routing, retention, or acceptable-use
                rules without control by Forge.
              </p>
              <p>
                Review every destination, model, prompt, selected file, requested tool
                action, and expected cost before approving an operation. Forge is not
                responsible for provider charges, inaccurate output, provider downtime,
                provider retention, or actions taken by a provider under its own
                terms.
              </p>
            </div>

            <div>
              <h3>3.4 Agentic actions and human review</h3>
              <p>
                Struct may use AI agents to inspect files, propose or apply changes,
                execute commands, call tools, access configured services, and perform
                other development actions. Agentic tool actions are presented for your
                approval before execution where the Application requires approval. You
                remain solely responsible for reading the proposed action, deciding
                whether to approve it, supervising the result, reviewing changes,
                testing the result, and reverting actions when necessary.
              </p>
              <p>
                Approval is not a guarantee of safety. Do not grant an agent broader
                access than necessary, and do not treat a model, generated code,
                approval prompt, or automated workflow as a substitute for code
                review, security review, testing, backups, or professional judgment.
              </p>
            </div>

            <div>
              <h3>3.5 Your content and permissions</h3>
              <p>
                You retain your rights in code, files, prompts, instructions,
                documentation, and other content that you create or provide
                (&quot;Your Content&quot;), subject to third-party rights and the
                licenses that apply to that content. You represent and warrant that you
                have all rights, permissions, notices, and legal authority required to
                use Your Content with Struct, the backend, and every provider you
                select.
              </p>
              <p>
                By submitting content to a backend feature, you grant Forge a
                non-exclusive, worldwide, royalty-free license to host, store,
                transmit, process, secure, display, analyze, evaluate, and otherwise
                use Your Content solely as necessary to provide, maintain, secure, and
                improve the service as described in the Privacy Policy. This does not
                transfer ownership of Your Content to Forge. Third-party providers may
                receive content under their own terms when you use a provider
                integration.
              </p>
            </div>

            <div>
              <h3>3.6 AI-generated output</h3>
              <p>
                AI output is probabilistic and may be inaccurate, incomplete, biased,
                insecure, outdated, unavailable, similar to output generated for other
                users, or unsuitable for your purpose. It may contain vulnerable code,
                license conflicts, hallucinated APIs, destructive commands, malicious
                instructions from untrusted files, or content that violates a third
                party&apos;s rights.
              </p>
              <p>
                You must independently review all output for correctness, security,
                privacy, licensing, originality, compatibility, performance, and
                fitness for purpose before relying on it, shipping it, or using it in
                production or a safety-critical environment. Forge does not guarantee
                that output is original, non-infringing, secure, or suitable for any
                particular use, and disclaims all liability arising from your use of
                AI-generated output.
              </p>
            </div>

            <div>
              <h3>3.7 Third-party services and software</h3>
              <p>
                Struct may include or interoperate with open-source software,
                extensions, runtimes, package managers, model providers, OpenRouter,
                and other third-party technology. Those components may be subject to
                separate licenses, notices, acceptable-use rules, pricing, service
                limits, and changes outside Forge&apos;s control. You must comply with
                all applicable terms and preserve required notices.
              </p>
              <p>
                Forge does not endorse, guarantee, or assume responsibility for any
                third-party service, model, package, repository, tool, recommendation,
                routing decision, or result accessed through Struct.
              </p>
            </div>

            <div>
              <h3>3.8 Acceptable use of the backend and services</h3>
              <p>
                When using the hosted backend, accounts, or provider-routing features,
                you must not:
              </p>
              <ul>
                <li>Access, alter, destroy, or exfiltrate data without authorization</li>
                <li>Deploy malware, ransomware, spyware, credential theft, or destructive code</li>
                <li>Evade authentication, access controls, rate limits, or security monitoring</li>
                <li>Infringe intellectual-property, privacy, publicity, or other rights</li>
                <li>Process regulated or classified information without required authorization</li>
                <li>Abuse a provider, overload a service, or bypass provider restrictions</li>
                <li>Use automated calls to create unreasonable cost, load, or security risk</li>
                <li>Generate or deploy content that violates applicable law or a connected service&apos;s terms</li>
                <li>Misrepresent AI-generated work as reviewed, tested, or human-authored when it was not</li>
                <li>Engage in any activity that is illegal, fraudulent, or harmful to Forge, other users, or third parties</li>
              </ul>
              <p>
                This list is illustrative, not exhaustive. Forge may suspend access to
                backend features or take other appropriate action where necessary to
                address legal, security, abuse, or operational risk, with or without
                prior notice.
              </p>
            </div>

            <div>
              <h3>3.9 Availability, updates, and changes</h3>
              <p>
                The backend services may change, be discontinued, experience outages,
                or contain defects. Forge does not promise uninterrupted availability,
                continued support for a provider or operating system, or preservation
                of hosted account data beyond applicable retention requirements.
              </p>
              <p>
                Updates to the open-source client are governed by the MIT License and
                the project’s normal release process. Forge has no obligation to
                provide updates, support, or maintenance for either the client or the
                backend.
              </p>
            </div>

            <div>
              <h3>3.10 Disclaimers</h3>
              <p>
                TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE STRUCT CLIENT,
                THE BACKEND, PROVIDER ROUTING, AND ALL RELATED MATERIALS ARE PROVIDED
                &quot;AS IS&quot; AND &quot;AS AVAILABLE,&quot; WITHOUT WARRANTIES OF
                ANY KIND, WHETHER EXPRESS, IMPLIED, STATUTORY, OR OTHERWISE. FORGE AND
                ITS CONTRIBUTORS, MAINTAINERS, LICENSORS, AND SERVICE PROVIDERS
                EXPRESSLY DISCLAIM ALL WARRANTIES, INCLUDING BUT NOT LIMITED TO
                WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE,
                NON-INFRINGEMENT, TITLE, ACCURACY, SECURITY, AVAILABILITY, AND QUIET
                ENJOYMENT.
              </p>
              <p>
                FORGE DOES NOT WARRANT THAT STRUCT, THE BACKEND, AN AGENT, GENERATED
                OUTPUT, A PROVIDER, A LOCAL MODEL, OR A CONNECTED SERVICE WILL BE
                ERROR-FREE, SECURE, PRIVATE, UNINTERRUPTED, COMPATIBLE, OR FREE FROM
                MALWARE OR OTHER HARMFUL COMPONENTS. NO REPRESENTATION THAT DATA IS
                &quot;PROTECTED&quot; OR THAT SAFEGUARDS ARE USED MEANS THAT DATA IS
                GUARANTEED TO BE 100% SAFE.
              </p>
              <p>
                The MIT License also contains its own warranty disclaimer, which
                applies to the open-source software.
              </p>
            </div>

            <div>
              <h3>3.11 Limitation of liability</h3>
              <p>
                TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT WILL
                FORGE OR ITS CONTRIBUTORS, MAINTAINERS, LICENSORS, SERVICE PROVIDERS,
                OR AFFILIATES BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL,
                CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR FOR ANY LOSS OF
                DATA, CODE, PROFITS, REVENUE, BUSINESS, GOODWILL, SECURITY, PROVIDER
                CREDITS, SYSTEM AVAILABILITY, OR OTHER INTANGIBLE LOSSES, ARISING OUT
                OF OR RELATED TO STRUCT, THE BACKEND, A PROVIDER, OR THESE TERMS,
                WHETHER BASED ON WARRANTY, CONTRACT, TORT (INCLUDING NEGLIGENCE),
                STRICT LIABILITY, OR ANY OTHER LEGAL THEORY, EVEN IF ADVISED OF THE
                POSSIBILITY OF SUCH DAMAGES AND EVEN IF A REMEDY FAILS OF ITS
                ESSENTIAL PURPOSE.
              </p>
              <p>
                TO THE EXTENT LIABILITY CANNOT BE EXCLUDED, THE TOTAL AGGREGATE
                LIABILITY OF FORGE AND THE FOREGOING PARTIES ARISING OUT OF OR RELATED
                TO THESE TERMS OR THE HOSTED SERVICES WILL NOT EXCEED THE GREATER OF
                (A) THE AMOUNT YOU PAID (IF ANY) FOR THE RELEVANT FORGE SERVICE IN THE
                TWELVE (12) MONTHS PRECEDING THE EVENT GIVING RISE TO THE CLAIM, OR
                (B) ONE HUNDRED U.S. DOLLARS (US $100), OR THE MINIMUM AMOUNT
                PERMITTED BY APPLICABLE LAW. SOME JURISDICTIONS DO NOT ALLOW CERTAIN
                EXCLUSIONS OR LIMITATIONS, SO SOME OF THE ABOVE MAY NOT APPLY TO YOU.
              </p>
              <p>
                The MIT License also contains its own limitation of liability, which
                applies to the open-source software.
              </p>
            </div>

            <div>
              <h3>3.12 Indemnification</h3>
              <p>
                To the maximum extent permitted by law, you agree to defend, indemnify,
                and hold harmless Forge and its contributors, maintainers, licensors,
                service providers, and affiliates from and against any and all claims,
                liabilities, damages, losses, costs, and expenses (including reasonable
                attorneys&apos; fees) arising out of or related to: (a) your use of the
                hosted backend or accounts; (b) Your Content submitted to the backend;
                (c) your account or credentials; (d) your use of any provider; (e) your
                violation of these Terms or any applicable law; or (f) your
                infringement or violation of any third-party right. This obligation
                does not apply to the extent a claim is caused by liability that cannot
                legally be shifted under applicable law.
              </p>
            </div>

            <div>
              <h3>3.13 Suspension and termination</h3>
              <p>
                You may stop using the backend services at any time. Forge may suspend
                or terminate your account or backend access at any time, with or
                without notice, for any reason, including but not limited to abuse,
                security risk, legal requirements, violation of these Terms, or
                operational reasons. Local software and data remain on your device and
                continue to be governed by the MIT License.
              </p>
              <p>
                Provisions that by their nature should survive termination —
                including ownership of Your Content, data-use rights for data already
                collected, disclaimers, limitations of liability, indemnification, and
                dispute-related provisions — will survive.
              </p>
            </div>

            <div>
              <h3>3.14 Governing law and dispute resolution</h3>
              <p>
                These Terms and any dispute arising out of or relating to them or the
                hosted services will be governed by the laws of the State of Florida,
                United States, without regard to its conflict of law principles,
                except to the extent applicable consumer protection laws in your
                jurisdiction require otherwise.
              </p>
              <p>
                Any dispute arising out of or relating to these Terms or the hosted
                services shall first be attempted to be resolved through good-faith
                informal negotiation. If the dispute cannot be resolved informally,
                it shall be resolved exclusively in the state or federal courts located
                in Florida, and you consent to the personal jurisdiction of such
                courts. Notwithstanding the foregoing, either party may seek injunctive
                or other equitable relief in any court of competent jurisdiction to
                protect its intellectual property or confidential information.
              </p>
              <p>
                TO THE MAXIMUM EXTENT PERMITTED BY LAW, YOU AND FORGE AGREE THAT EACH
                MAY BRING CLAIMS AGAINST THE OTHER ONLY IN AN INDIVIDUAL CAPACITY AND
                NOT AS A PLAINTIFF OR CLASS MEMBER IN ANY PURPORTED CLASS, COLLECTIVE,
                OR REPRESENTATIVE PROCEEDING.
              </p>
            </div>

            <div>
              <h3>3.15 Export controls</h3>
              <p>
                You agree to comply with all applicable export and import control laws
                and regulations, including those of the United States. You represent
                that you are not located in, under the control of, or a national or
                resident of any country or person to which the United States has
                embargoed goods or services, and that you are not on any U.S.
                government list of prohibited or restricted parties.
              </p>
            </div>

            <div>
              <h3>3.16 Changes to this policy and terms</h3>
              <p>
                We may update this page as Struct, the backend, provider integrations,
                or data practices change. The latest version will include an updated
                date. Where required by law, we will provide additional notice or
                obtain consent for material changes. Your continued use of the hosted
                services after an update constitutes acceptance of the updated terms
                to the maximum extent permitted by law.
              </p>
            </div>

            <div>
              <h3>3.17 Miscellaneous</h3>
              <p>
                These Terms, together with the Privacy Policy and the MIT License (as
                applicable), constitute the entire agreement between you and Forge
                regarding the hosted services and supersede all prior or
                contemporaneous agreements on that subject. If any provision is found
                unenforceable, the remaining provisions will remain in full force and
                effect. Forge’s failure to enforce any right or provision will not
                constitute a waiver. You may not assign these Terms without Forge’s
                prior written consent; Forge may assign them freely. Headings are for
                convenience only.
              </p>
            </div>
          </section>

          {/* 4. Contact */}
          <section>
            <h2>4. Contact and license</h2>
            <p>
              Questions, privacy requests, security reports, and project-related
              inquiries can be submitted through the official Struct repository or the
              support channel provided with your account. For a suspected security
              issue, do not publicly disclose exploit details, private code, or
              credentials until a private reporting channel is available.
            </p>
            <p>
              The Struct client is licensed under the MIT License. The full license
              text is available in the GitHub repository file <code>LICENSE</code>.
            </p>
            <p>
              Struct
              <br />
              Forge
              <br />
              GitHub: ForgeBuilds/Struct
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}