import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Policy vs RBAC";
const B = "Definitions, Initiatives and Assignments";
const C = "Policy Effects";
const D = "Compliance, Remediation and Locks";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer",
  topicSlug: "governance-and-policies",
  idPrefix: "de.gov",
  questions: [
    q(A, "What does Azure Policy control?", ["Who can act", "What resources and configurations are allowed", "Billing", "Networking only"], 1, "Rules about the resources themselves."),
    q(A, "What does Azure RBAC control?", ["Allowed regions", "Who can perform which actions on resources", "Resource tags", "VM sizes"], 1, "Identity and permissions."),
    q(A, "An Owner tries to create a storage account in a disallowed region. What happens?", ["It succeeds — Owners bypass policy", "The deployment is denied by the policy", "It's moved to an allowed region", "Nothing"], 1, "Policy applies regardless of role."),
    q(A, "Which tool enforces 'all resources must have a CostCenter tag'?", ["RBAC", "Azure Policy", "NSG", "Key Vault"], 1, "Policy can deny, append or modify tags."),
    q(A, "Which tool decides whether a contractor can delete a database?", ["Azure Policy", "RBAC", "Blueprints", "Advisor"], 1, "Permissions are RBAC."),
    q(A, "How do Policy and RBAC work together?", ["They conflict", "RBAC grants the right to act; Policy limits what the result can look like", "Policy replaces RBAC", "RBAC replaces Policy"], 1, "Both are checked."),
    q(A, "Is Azure Policy evaluated for resources created through the CLI and Terraform too?", ["No, only the portal", "Yes — all ARM requests are evaluated", "Only Terraform", "Only scripts"], 1, "Every deployment path."),
    q(A, "Which statement is true?", ["Policy can grant permissions", "Policy can't grant permissions; it only evaluates or changes resource properties", "RBAC can enforce tags", "Neither applies to subscriptions"], 1, "Different jobs."),

    q(B, "What is a policy definition?", ["A role", "A JSON rule describing a condition and an effect", "A resource group", "A tag"], 1, "if ... then effect."),
    q(B, "What is an initiative (policy set)?", ["One rule", "A group of policy definitions assigned together", "A subscription", "A management group"], 1, "e.g. a compliance baseline."),
    q(B, "What makes a policy take effect?", ["Writing the definition", "Assigning it to a scope", "Saving it in Git", "Tagging resources"], 1, "Definitions do nothing until assigned."),
    q(B, "Which scopes can a policy be assigned to?", ["Only resources", "Management group, subscription or resource group", "Only tenants", "Only regions"], 1, "Inherited downward."),
    q(B, "What is an exclusion on a policy assignment?", ["A deleted policy", "A child scope where the assignment doesn't apply", "An effect", "A tag"], 1, "e.g. exclude a sandbox resource group."),
    q(B, "What is a policy exemption?", ["A permanent delete", "A recorded waiver for a resource or scope, often time-limited, with a reason", "An initiative", "A role"], 1, "Auditable exceptions."),
    q(B, "Why use parameters in policy definitions?", ["Required", "Reuse one definition with different values, like allowed regions", "Faster evaluation", "Encryption"], 1, "Set values at assignment time."),
    q(B, "What does a built-in policy like 'Allowed locations' do?", ["Moves resources", "Restricts the regions resources can be deployed to", "Lists regions", "Charges per region"], 1, "Common data-residency control."),
    q(B, "Why assign a baseline initiative at the management group level?", ["Cheaper", "It applies consistently to every subscription underneath", "Required", "Faster"], 1, "Central governance."),

    q(C, "What does the Deny effect do?", ["Logs only", "Blocks the create or update request that violates the rule", "Deletes resources", "Fixes resources"], 1, "Prevents non-compliance."),
    q(C, "What does the Audit effect do?", ["Blocks", "Allows the request but marks the resource non-compliant", "Deletes", "Modifies"], 1, "Good for rolling out new rules."),
    q(C, "What does the Append effect do?", ["Deletes fields", "Adds fields to the resource during create or update", "Blocks", "Audits only"], 1, "e.g. add an IP rule."),
    q(C, "What does the Modify effect do?", ["Nothing", "Adds, updates or removes properties such as tags", "Denies", "Exports"], 1, "Supports remediation tasks."),
    q(C, "What does DeployIfNotExists do?", ["Deletes resources", "Deploys a related resource or setting when it's missing, e.g. diagnostic settings", "Blocks", "Audits"], 1, "Needs a managed identity to deploy."),
    q(C, "What does AuditIfNotExists do?", ["Deploys", "Flags a resource as non-compliant if a related resource is missing", "Denies", "Modifies"], 1, "e.g. VMs without an extension."),
    q(C, "What does the Disabled effect do?", ["Deletes the policy", "Turns off evaluation without removing the assignment", "Blocks everything", "Audits"], 1, "Useful via a parameter."),
    q(C, "Which effect would you start with to measure impact before enforcing a rule?", ["Deny", "Audit", "Modify", "DeployIfNotExists"], 1, "See what would fail first."),
    q(C, "Why do DeployIfNotExists and Modify assignments need a managed identity?", ["Logging", "They make changes to resources on your behalf", "Billing", "Required for all policies"], 1, "Grant it the needed role."),

    q(D, "Where do you see which resources violate policies?", ["Activity log", "Azure Policy → Compliance", "Cost analysis", "Metrics"], 1, "Per assignment and resource."),
    q(D, "Does Audit or Deny fix existing non-compliant resources?", ["Yes", "No — use remediation tasks (for Modify/DeployIfNotExists) or fix them yourself", "Only Deny", "Only Audit"], 1, "Deny only affects new requests."),
    q(D, "What is a remediation task?", ["A backup", "A job that applies a Modify or DeployIfNotExists policy to existing resources", "A deletion", "A role"], 1, "Brings old resources into compliance."),
    q(D, "What does a CanNotDelete resource lock do?", ["Blocks reading", "Allows reading and modifying but prevents deletion", "Blocks everything", "Encrypts"], 1, "Protects critical resources."),
    q(D, "What does a ReadOnly lock do?", ["Blocks deletion only", "Allows reads but blocks updates and deletion", "Blocks reads", "Nothing"], 1, "Can break operations that need write calls."),
    q(D, "Do resource locks apply to Owners too?", ["No", "Yes — the lock must be removed first", "Only Readers", "Only on weekends"], 1, "Protects against accidents."),
    q(D, "Why can a ReadOnly lock on a storage account break apps?", ["It doesn't", "Listing keys is a write (POST) operation, so it's blocked", "It deletes containers", "It encrypts data"], 1, "Locks affect control-plane writes."),
    q(D, "How often are existing resources evaluated for compliance?", ["Never", "Periodically (and on create/update), or on demand via a scan", "Only at creation", "Once a year"], 1, "Compliance data updates over time."),

    q(E, "Someone sets a Deny 'allowed regions' policy and the next deployment fails. What should they have done first?", ["Nothing", "Run it as Audit to find impacted resources and pipelines", "Remove RBAC", "Add a lock"], 1, "Audit before Deny."),
    q(E, "A Deny tag policy blocks a resource created by a deployment pipeline. Fix?", ["Delete the policy", "Add the required tags to the template (or use Modify to add them)", "Give the pipeline Owner", "Retry"], 1, "Owners don't bypass policy."),
    q(E, "A DeployIfNotExists policy shows non-compliant resources but nothing gets deployed. Why?", ["It's broken", "Existing resources need a remediation task (and the identity needs permissions)", "It's Audit only", "Locks"], 1, "DINE runs on new/updated resources automatically."),
    q(E, "Is a resource lock a security boundary against a malicious Owner?", ["Yes", "No — an Owner can remove the lock", "Only ReadOnly", "Only at subscription scope"], 1, "Locks prevent accidents, not attackers."),
    q(E, "Where is the best place to enforce organisation-wide standards?", ["Each resource", "Management group level assignments", "Inside apps", "README files"], 1, "Consistent inheritance."),
    q(E, "A team needs one VM exempt from a policy for a migration. Best approach?", ["Delete the policy", "Create a time-limited exemption with a justification", "Disable all policies", "Give them Owner"], 1, "Auditable and temporary."),
    q(E, "Can Azure Policy enforce a naming convention?", ["No", "Yes — with a condition on the resource name and a Deny effect", "Only for VMs", "Only with RBAC"], 1, "e.g. names must start with 'de-'."),
    q(E, "Why can too many Deny policies slow teams down?", ["They don't", "Legitimate deployments fail without clear guidance, so communicate and document them", "They cost money", "They delete data"], 1, "Governance should guide, not just block."),
    q(E, "What's the difference between an exclusion and an exemption?", ["None", "Exclusions skip scopes when assigning; exemptions waive specific resources with a reason and optional expiry", "Exemptions are permanent", "Exclusions expire"], 1, "Exemptions are better documented."),
    q(E, "Which pairing gives the strongest protection for a production database?", ["Only RBAC", "Least-privilege RBAC + a CanNotDelete lock + policies for config standards", "Only a lock", "Only Audit"], 1, "Layers of control."),
    q(E, "A policy evaluates 'Microsoft.Storage/storageAccounts/minimumTlsVersion'. What is it checking?", ["Region", "That storage accounts require a minimum TLS version", "Tags", "Cost"], 1, "Security baseline settings."),
    q(E, "What does 'non-compliant' on an Audit policy mean for the resource?", ["It's deleted", "It still works; it's just flagged in compliance reports", "It's locked", "It's moved"], 1, "Audit never blocks."),
    q(E, "A policy is assigned but compliance shows 'Not started'. Why?", ["It's broken", "The initial evaluation hasn't run yet — it can take time after assignment", "It's disabled", "Locks"], 1, "Trigger an on-demand scan if needed."),
    q(E, "Can Azure Policy require diagnostic logs to be sent to Log Analytics?", ["No", "Yes — DeployIfNotExists can create diagnostic settings", "Only with RBAC", "Only for VMs"], 1, "Common governance pattern."),
    q(B, "In what format are policy definitions written?", ["YAML", "JSON", "XML", "SQL"], 1, "With a policyRule containing if/then."),
    q(D, "Who can create or remove resource locks?", ["Anyone", "Users with Microsoft.Authorization/locks permissions, such as Owner or User Access Administrator", "Readers", "Only Microsoft"], 1, "Contributor can't manage locks."),
  ],
};
