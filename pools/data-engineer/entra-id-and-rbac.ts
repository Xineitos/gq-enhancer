import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Identities: Users, Service Principals and Managed Identities";
const B = "How RBAC Works: Principal + Role + Scope";
const C = "Control Plane vs Data Plane";
const D = "Least Privilege and Troubleshooting";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer",
  topicSlug: "entra-id-and-rbac",
  idPrefix: "de.rbac",
  questions: [
    q(A, "What is Microsoft Entra ID?", ["A database", "Azure's cloud identity service (formerly Azure Active Directory)", "A VM type", "A storage account"], 1, "It authenticates users and applications."),
    q(A, "What is a service principal?", ["A human admin", "An identity for an application or automation to access Azure resources", "A subscription", "A resource group"], 1, "Apps sign in as a service principal."),
    q(A, "What is a managed identity?", ["A shared password", "An Entra identity Azure creates and manages for a resource, with no secrets to store", "A user group", "A key vault"], 1, "No credentials in code."),
    q(A, "What's the difference between system-assigned and user-assigned managed identities?", ["None", "System-assigned is tied to one resource's lifecycle; user-assigned is standalone and can be shared", "User-assigned is deleted with the resource", "System-assigned can be shared"], 1, "Delete the resource, lose a system-assigned identity."),
    q(A, "Why prefer a managed identity over a service principal with a client secret?", ["It's faster", "No secret to rotate or leak", "It has more permissions", "It's required"], 1, "Azure handles the credentials."),
    q(A, "An Azure Data Factory needs to read a storage account. What's the recommended identity?", ["A personal user account", "The factory's managed identity with a role on the storage account", "A shared admin password", "An anonymous SAS for everyone"], 1, "Grant a data role to the managed identity."),
    q(A, "What is a security group in Entra ID used for in RBAC?", ["Encryption", "Assigning roles to many users at once", "Networking", "Billing"], 1, "Assign to groups, not individuals."),
    q(A, "Where does a service principal's client secret belong?", ["In source code", "In a secret store like Azure Key Vault", "In a README", "In a pipeline log"], 1, "Better still, avoid secrets with managed identities."),

    q(B, "What three things make up an Azure role assignment?", ["User, password, region", "Security principal, role definition, scope", "Subscription, VM, network", "Tenant, key, policy"], 1, "Who, what, where."),
    q(B, "Which built-in role grants full access, including assigning roles to others?", ["Contributor", "Owner", "Reader", "User Access Administrator only"], 1, "Owner = Contributor + role management."),
    q(B, "What can Contributor NOT do?", ["Create resources", "Grant access (assign roles) to others", "Delete resources", "Modify resources"], 1, "That needs Owner or User Access Administrator."),
    q(B, "What does the Reader role allow?", ["Changing settings", "Viewing resources but not changing them", "Deleting resources", "Reading blob data always"], 1, "Control-plane read only."),
    q(B, "From largest to smallest, what are the RBAC scope levels?", ["Resource, group, subscription", "Management group, subscription, resource group, resource", "Tenant, region, VM", "Subscription, management group, resource"], 1, "Assignments inherit downward."),
    q(B, "A role assigned at a resource group applies to...", ["Only the group", "Every resource inside that resource group", "The whole subscription", "Nothing"], 1, "Scope inheritance."),
    q(B, "Are Azure RBAC permissions additive across multiple assignments?", ["No", "Yes — effective permissions are the union of all assignments", "Only the most recent counts", "Only the narrowest counts"], 1, "Deny assignments are the exception."),
    q(B, "What is a custom role?", ["A built-in role", "A role you define with a specific list of allowed actions", "A user", "A policy"], 1, "Used when no built-in role fits."),
    q(B, "What do Actions and DataActions in a role definition cover?", ["The same thing", "Actions: management operations. DataActions: operations on data inside resources", "Billing and logs", "Networks and DNS"], 1, "Control plane vs data plane."),
    q(B, "Where can you see who has access to a resource?", ["Activity log only", "Access control (IAM) blade → Role assignments", "Metrics", "Cost management"], 1, "Includes inherited assignments."),

    q(C, "What is the control plane?", ["The data inside a resource", "Managing resources themselves — create, configure, delete (Azure Resource Manager)", "The network", "The billing system"], 1, "e.g. creating a storage account."),
    q(C, "What is the data plane?", ["Resource configuration", "Working with the data inside a resource, e.g. reading blobs or querying a database", "The portal", "Policies"], 1, "Needs data-plane permissions."),
    q(C, "A user is Owner of a storage account but gets 403 reading blobs with Entra auth. Why?", ["The account is broken", "Owner is control plane; they need a data role like Storage Blob Data Reader", "Blobs are always public", "Owner can't read anything"], 1, "A classic trap."),
    q(C, "Which role lets an identity read and write blob data?", ["Contributor", "Storage Blob Data Contributor", "Reader", "Owner"], 1, "A data-plane role."),
    q(C, "Which role is enough to read blob contents only?", ["Reader", "Storage Blob Data Reader", "Contributor", "Network Contributor"], 1, "Least privilege for reads."),
    q(C, "Why can Contributor sometimes still read data using account keys?", ["It can't", "Contributor can list storage account keys, which grant full data access", "Keys are public", "Reader can too"], 1, "Disable shared key access if you rely on RBAC."),
    q(C, "Which plane does creating a new Key Vault belong to?", ["Data plane", "Control plane", "Neither", "Both"], 1, "Reading a secret is data plane."),
    q(C, "Reading a secret from Key Vault with RBAC needs which kind of role?", ["Control-plane Reader", "A data role such as Key Vault Secrets User", "Owner on the subscription", "None"], 1, "Data-plane permissions."),

    q(D, "What is the principle of least privilege?", ["Give everyone Owner", "Grant only the permissions needed, at the narrowest scope", "Remove all permissions", "Use one shared account"], 1, "Reduces blast radius."),
    q(D, "A pipeline needs to write to one container. What's the least-privilege assignment?", ["Owner on the subscription", "Storage Blob Data Contributor on that container (or account)", "Contributor on the resource group", "Global Administrator"], 1, "Narrow role, narrow scope."),
    q(D, "You just assigned a role but access still fails. What's a common reason?", ["Roles never work", "Role assignments can take a few minutes to propagate (and tokens may need refreshing)", "The portal is down", "RBAC is disabled"], 1, "Wait and retry with a new token."),
    q(D, "What does Privileged Identity Management (PIM) provide?", ["Encryption", "Just-in-time, time-limited elevation to privileged roles", "Backups", "Networking"], 1, "No standing admin access."),
    q(D, "Where do you check who changed a role assignment?", ["Metrics", "The Activity log", "Cost analysis", "Advisor"], 1, "Control-plane operations are logged."),
    q(D, "Which tool shows the effective access a user has on a resource?", ["Network Watcher", "Access control (IAM) → Check access", "Azure Monitor", "Policy"], 1, "Includes group and inherited assignments."),
    q(D, "Why assign roles to groups instead of individual users?", ["Required", "Easier to manage and audit as people join and leave", "Faster logins", "Cheaper"], 1, "Change membership, not assignments."),
    q(D, "A user gets 'AuthorizationFailed' creating a VM in a resource group. What should you check first?", ["The VM size", "Their role assignments at that resource group or above", "DNS", "The VNet"], 1, "Control-plane permission issue."),

    q(E, "Why is giving a data pipeline Owner on the subscription risky?", ["It isn't", "It can change anything, including access for others — far beyond what it needs", "It's slower", "It's not allowed"], 1, "Least privilege."),
    q(E, "A managed identity is deleted with its VM. Which type was it?", ["User-assigned", "System-assigned", "Service principal", "Guest"], 1, "System-assigned follows the resource lifecycle."),
    q(E, "Is Entra ID Global Administrator the same as Azure subscription Owner?", ["Yes", "No — Entra roles manage the directory; Azure RBAC roles manage resources", "Only in small tenants", "Only for groups"], 1, "Two separate role systems."),
    q(E, "A secret expired and the nightly pipeline failed. What change prevents this?", ["Longer passwords", "Use a managed identity instead of a client secret", "Disable RBAC", "Run it manually"], 1, "No secrets to expire."),
    q(E, "Why might a role at the management group level surprise you?", ["It doesn't apply", "It's inherited by every subscription and resource underneath", "It expires", "It only applies to billing"], 1, "Broad scope, broad impact."),
    q(E, "Granting Reader on a storage account lets a user download blobs with Entra auth?", ["Yes", "No — Reader has no data-plane access", "Only in the portal", "Only small blobs"], 1, "Use Storage Blob Data Reader."),
    q(E, "A developer's personal account is used by a production pipeline. What's the problem?", ["None", "The pipeline breaks when they leave, and actions can't be told apart from the person", "It's faster", "It's cheaper"], 1, "Use a workload identity."),
    q(E, "What is a deny assignment?", ["A removed role", "A rule that blocks specific actions even if a role allows them", "A policy effect", "A network rule"], 1, "Usually created by Azure (e.g. managed apps, blueprints)."),
    q(E, "Why should you avoid sharing storage account keys with every app?", ["Keys are slow", "They grant full access to all data and can't be scoped", "They expire hourly", "They only work in the portal"], 1, "Prefer Entra auth or scoped SAS."),
    q(E, "A role assigned directly on a single blob container is...", ["Not possible", "Possible — containers are a valid scope for storage data roles", "Only for Owners", "Only for keys"], 1, "Very fine-grained access."),
    q(E, "What's the risk of a client secret committed to a Git repository?", ["None", "Anyone with repo access can authenticate as the app", "It expires faster", "Git rejects it"], 1, "Rotate it immediately and move to Key Vault."),
    q(E, "Who can assign roles on a resource?", ["Anyone with Reader", "Owners and User Access Administrators (or roles with Microsoft.Authorization/roleAssignments/write)", "Contributors", "Only Microsoft"], 1, "Role management is restricted."),
    q(E, "A guest user from another tenant needs access to one resource group. What do you do?", ["Make them Global Admin", "Invite them as a B2B guest and assign a role at that resource group", "Share your password", "Create a VM for them"], 1, "Guests get RBAC like members."),
    q(E, "How long do RBAC changes typically take to apply?", ["Instantly always", "Usually within minutes, but may need a new token", "24 hours", "A week"], 1, "Plan for propagation delays."),
    q(A, "What is a tenant in Entra ID?", ["A VM", "A dedicated instance of Entra ID representing an organisation", "A subscription", "A region"], 1, "Subscriptions trust one tenant."),
    q(B, "Which role can manage access but not resources themselves?", ["Contributor", "User Access Administrator", "Reader", "Owner"], 1, "Role assignments only."),
  ],
};
