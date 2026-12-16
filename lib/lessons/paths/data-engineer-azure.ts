import type { Lesson } from "../types";

// Data Engineer — Microsoft Azure + Power BI
export const dataEngineerAzureLessons: Lesson[] = [
  // ── Azure Identity & Access Management ──────────────────────────────────
  {
    slug: "entra-id-and-rbac",
    title: "Entra ID & RBAC",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Every Azure data pipeline has to prove who it is before it can read a storage account, query a database or write to a lake. Entra ID (formerly Azure Active Directory) handles identity, and RBAC decides what each identity is allowed to do. Use case 1: A Data Factory pipeline that reads from Data Lake Storage using its managed identity — no passwords or keys stored anywhere. Use case 2: Giving analysts read-only access to the curated zone of a lake while engineers can write to the raw zone. Use case 3: Debugging the classic \"403 AuthorizationPermissionMismatch\" error when someone has the Contributor role but still can't read blobs. The GQ tests managed identities, role assignment scope and data-plane vs control-plane roles.",
      },
      {
        heading: "Identities: Users, Service Principals and Managed Identities",
        content:
          "A security principal is anything that can be granted access: a user, a group, a service principal (an app registration's identity) or a managed identity. Managed identities are the preferred option for Azure services: Azure creates and rotates the credentials for you, so there are no secrets in code or config. A system-assigned identity is tied to one resource and deleted with it; a user-assigned identity is a standalone resource you can attach to many services.",
        code: `# Enable a system-assigned identity on a Function App
az functionapp identity assign --name ingest-func --resource-group rg-data

# In Python code, DefaultAzureCredential picks up the managed identity
# automatically in Azure (and your az login locally) — no keys needed.
from azure.identity import DefaultAzureCredential
from azure.storage.blob import BlobServiceClient

client = BlobServiceClient(
    account_url="https://lakeprod.blob.core.windows.net",
    credential=DefaultAzureCredential(),
)`,
      },
      {
        heading: "How RBAC Works: Principal + Role + Scope",
        content:
          "A role assignment combines three things: who (the security principal), what (a role definition — a set of allowed actions) and where (the scope). Scopes form a hierarchy: management group > subscription > resource group > resource. An assignment at a higher scope is inherited by everything below it. Built-in roles include Owner (everything, including granting access), Contributor (manage resources but not access) and Reader (view only).",
        code: `# Grant the Function App's identity read access to blobs in ONE storage account
az role assignment create \\
  --assignee <principal-id-of-ingest-func> \\
  --role "Storage Blob Data Reader" \\
  --scope /subscriptions/<sub>/resourceGroups/rg-data/providers/Microsoft.Storage/storageAccounts/lakeprod`,
      },
      {
        heading: "Control Plane vs Data Plane",
        content:
          "This is the most common source of access bugs. Control-plane roles (Owner, Contributor, Reader) manage the resource itself — create, configure, delete. Data-plane roles grant access to the data inside it: Storage Blob Data Reader / Contributor / Owner for blobs and ADLS Gen2, Key Vault Secrets User for secrets, db_datareader (or Entra users mapped to SQL roles) for Azure SQL. Being Contributor on a storage account does not let you read its blobs through Entra ID.",
        code: `# Contributor on the storage account → can change its settings
# but reading a blob with Entra auth fails with:
#   403 AuthorizationPermissionMismatch
# Fix: add a data-plane role
az role assignment create --assignee <user-or-identity> \\
  --role "Storage Blob Data Contributor" --scope <storage-account-id>`,
      },
      {
        heading: "Least Privilege and Troubleshooting",
        content:
          "Grant the smallest role at the narrowest scope that does the job, and assign roles to groups rather than individual users, so access follows team membership — a leaver removed from the group loses it everywhere at once. When access fails, check: the right principal (system vs user-assigned identity?), the right role type (data plane?), the right scope, and propagation — new role assignments can take a few minutes to take effect. ADLS Gen2 can also apply POSIX-style ACLs on folders on top of RBAC.",
        code: `# List what an identity can do on a scope
az role assignment list --assignee <principal-id> --all -o table`,
      },
      {
        heading: "Common Traps",
        content:
          "Storing storage account keys or SAS tokens in pipeline configs instead of using managed identities — anyone who sees the config can use them, and nothing records who did. Assuming Owner/Contributor implies data access. Granting a role at the subscription scope \"to make it work\", which silently gives access to every resource in it. Forgetting that a deleted-and-recreated resource gets a new system-assigned identity, so old role assignments no longer apply.",
      },
    ],
  },
  {
    slug: "governance-and-policies",
    title: "Governance & Policies",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "As a data platform grows to hundreds of storage accounts, databases and pipelines, you can't rely on everyone remembering the rules. Azure Policy enforces them automatically. Use case 1: Denying any new storage account that allows public blob access, so a misconfiguration can never expose data. Use case 2: Requiring every resource to carry cost-center and owner tags so the finance team can charge costs back. Use case 3: Enforcing a naming convention like st<env><app> so resources are recognisable at a glance. The GQ tests policy effects, scope and the difference between Policy and RBAC.",
      },
      {
        heading: "Policy vs RBAC",
        content:
          "RBAC controls who can perform actions. Azure Policy controls what the resulting resources are allowed to look like, regardless of who creates them. An Owner can still be blocked by a Deny policy. Use both together: RBAC for permissions, Policy for standards and compliance.",
      },
      {
        heading: "Definitions, Initiatives and Assignments",
        content:
          "A policy definition is a JSON rule (an if condition and a then effect). An initiative (policy set) groups related definitions, such as a whole regulatory standard. An assignment applies a definition or initiative to a scope (management group, subscription or resource group) and can exclude child scopes. Parameters let one definition be reused with different values.",
        code: `{
  "if": {
    "allOf": [
      { "field": "type", "equals": "Microsoft.Storage/storageAccounts" },
      { "field": "Microsoft.Storage/storageAccounts/allowBlobPublicAccess", "equals": true }
    ]
  },
  "then": { "effect": "deny" }
}`,
      },
      {
        heading: "Policy Effects",
        content:
          "Deny blocks the create or update request. Audit allows it but flags the resource as non-compliant. Append adds fields (for example a tag) during the request. Modify adds, changes or removes properties and tags, and can remediate existing resources. DeployIfNotExists deploys a related resource when it's missing (for example diagnostic settings that send logs to Log Analytics). AuditIfNotExists flags a resource when a related resource is missing. Disabled turns the policy off.",
        code: `// Require a cost-center tag: deny resources that don't have one
{
  "if": { "field": "tags['cost-center']", "exists": "false" },
  "then": { "effect": "deny" }
}

// Enforce a naming pattern for storage accounts
{
  "if": {
    "allOf": [
      { "field": "type", "equals": "Microsoft.Storage/storageAccounts" },
      { "field": "name", "notLike": "st*" }
    ]
  },
  "then": { "effect": "deny" }
}`,
      },
      {
        heading: "Compliance, Remediation and Locks",
        content:
          "Policies are evaluated when resources are created or changed and periodically for existing resources; the compliance dashboard shows non-compliant resources. A new Deny policy doesn't delete or fix existing resources — use a remediation task (with Modify or DeployIfNotExists) for that. Resource locks are a separate safeguard: CanNotDelete prevents deletion — the usual choice for a production data lake. ReadOnly prevents any change, which can also block everyday operations (for example listing a storage account's keys), so it suits resources that truly never change.",
        code: `az lock create --name no-delete --lock-type CanNotDelete \\
  --resource-group rg-data-prod`,
      },
      {
        heading: "Common Traps",
        content:
          "Rolling out a new rule straight to Deny can break deployment pipelines — start with Audit, review the results, then switch. Assigning a policy at too low a scope so new subscriptions aren't covered. Expecting a Deny policy to fix resources that already exist. A tag policy only checks the exact tag name it was written for, so cost-center, CostCenter and cost_center become three different tags in your cost reports — agree one spelling and use it in every policy and template.",
      },
    ],
  },

  // ── Azure Networking ────────────────────────────────────────────────────
  {
    slug: "vnet-and-private-endpoints",
    title: "VNet & Private Endpoints",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "By default, Azure data services like Storage and SQL Database have public endpoints on the internet. Most organisations require data to stay on private networks, so that a leaked password or a wrong permission alone isn't enough for someone on the internet to reach it. Use case 1: Making a production data lake reachable only from inside your virtual network, with public access disabled. Use case 2: Letting a Databricks or Synapse workspace reach Azure SQL privately. Use case 3: Fixing a pipeline that suddenly fails after public access was turned off — usually a DNS problem. The GQ tests the difference between service endpoints and private endpoints and the DNS that makes private endpoints work.",
      },
      {
        heading: "Virtual Networks and Subnets",
        content:
          "A virtual network (VNet) is your private network in Azure, with an address space such as 10.0.0.0/16, divided into subnets such as 10.0.1.0/24. Resources in the same VNet can talk to each other privately. VNet peering connects two VNets so they can communicate over Microsoft's backbone. Address ranges must not overlap if you want to peer or connect on-premises networks.",
        code: `az network vnet create --name vnet-data --resource-group rg-data \\
  --address-prefixes 10.0.0.0/16 \\
  --subnet-name snet-private-endpoints --subnet-prefixes 10.0.1.0/24`,
      },
      {
        heading: "Service Endpoints",
        content:
          "A service endpoint extends your subnet's identity to an Azure service, so traffic from that subnet travels over the Azure backbone and the service can allow \"only this subnet\" in its firewall. But the service still uses its public IP address and public endpoint, so you can't switch public access off entirely, and the rule only recognises traffic from that VNet — not from peered VNets or on-premises.",
      },
      {
        heading: "Private Endpoints",
        content:
          "A private endpoint puts a network interface with a private IP from your subnet in front of a specific resource (for example one storage account's blob service). Traffic to that resource stays entirely on private IPs, and you can then disable public network access completely. It also works from peered VNets and from on-premises over VPN/ExpressRoute. Each sub-resource (blob, dfs, file, sql) needs its own private endpoint.",
        code: `az network private-endpoint create --name pe-lake-blob \\
  --resource-group rg-data --vnet-name vnet-data --subnet snet-private-endpoints \\
  --private-connection-resource-id <storage-account-id> \\
  --group-id blob --connection-name lake-blob-conn

az storage account update --name lakeprod --public-network-access Disabled`,
      },
      {
        heading: "Private DNS: The Part Everyone Forgets",
        content:
          "Clients still connect to the normal name (lakeprod.blob.core.windows.net). That name must resolve to the private endpoint's private IP, which is done with a Private DNS zone such as privatelink.blob.core.windows.net linked to your VNet. If DNS still returns the public IP, the connection goes to the public endpoint — and fails once public access is disabled.",
        code: `# From a VM inside the VNet, this should return a 10.x private IP:
nslookup lakeprod.blob.core.windows.net
#   lakeprod.privatelink.blob.core.windows.net  →  10.0.1.4   ✓ private
#   (a public IP here means the Private DNS zone isn't linked)`,
      },
      {
        heading: "Common Traps",
        content:
          "Disabling public access before DNS is in place breaks every pipeline. Creating a private endpoint for blob but not dfs, then ADLS Gen2 (dfs) calls still go public — and fail once public access is off. Managed services such as Data Factory need a managed virtual network with managed private endpoints, or a self-hosted integration runtime inside the VNet, to reach private resources. Overlapping address spaces block peering.",
      },
    ],
  },
  {
    slug: "nsg-and-traffic-control",
    title: "NSG & Traffic Control",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Network security groups are Azure's basic firewall for subnets and VMs. When a data job can't reach a database, an NSG rule is one of the first places to look. Use case 1: Allowing only the integration runtime's subnet to reach SQL Server on port 1433. Use case 2: Blocking all outbound internet access from a subnet that processes sensitive data, while still allowing Azure Storage. Use case 3: Diagnosing why a VM can't reach Event Hubs by checking effective security rules. The GQ tests rule priority, default rules and how subnet and NIC NSGs combine.",
      },
      {
        heading: "Security Rules and Priority",
        content:
          "An NSG holds inbound and outbound rules. Each rule has a priority (100–4096), source, destination, port, protocol and action (Allow or Deny). Rules are evaluated from the lowest priority number up, and the first match wins — processing stops there. NSGs are stateful: if an inbound connection is allowed, its return traffic is automatically allowed.",
        code: `az network nsg rule create --nsg-name nsg-data --resource-group rg-data \\
  --name allow-sql-from-ir --priority 100 --direction Inbound --access Allow \\
  --protocol Tcp --source-address-prefixes 10.0.2.0/24 \\
  --destination-port-ranges 1433

az network nsg rule create --nsg-name nsg-data --resource-group rg-data \\
  --name deny-sql-all --priority 200 --direction Inbound --access Deny \\
  --protocol Tcp --source-address-prefixes '*' --destination-port-ranges 1433
# Traffic from 10.0.2.0/24 matches priority 100 first → allowed`,
      },
      {
        heading: "Default Rules",
        content:
          "Every NSG has default rules you can't delete, at priorities 65000+. Inbound: AllowVnetInBound (traffic within the VNet), AllowAzureLoadBalancerInBound, then DenyAllInBound. Outbound: AllowVnetOutBound, AllowInternetOutBound, then DenyAllOutBound. So by default, inbound traffic from the internet is denied and outbound internet traffic is allowed. Your rules (lower numbers) override them.",
      },
      {
        heading: "Service Tags and Application Security Groups",
        content:
          "Service tags (Storage, Sql, AzureCloud, EventHub, Internet, VirtualNetwork, optionally region-scoped like Storage.WestEurope) stand in for Microsoft's changing IP ranges, so you can write \"allow outbound to Storage\" without maintaining IP lists — a hand-kept list goes stale when Microsoft adds addresses, and traffic to the new ones is silently blocked. Application security groups let you group VMs by role and write rules like \"web tier can reach data tier\".",
        code: `# Block internet, but allow Azure Storage, from a sensitive subnet
--name allow-storage-out --priority 100 --direction Outbound --access Allow \\
  --destination-address-prefixes Storage --destination-port-ranges 443
--name deny-internet-out --priority 200 --direction Outbound --access Deny \\
  --destination-address-prefixes Internet --destination-port-ranges '*'`,
      },
      {
        heading: "Subnet + NIC NSGs and Diagnosing Connectivity",
        content:
          "An NSG can be attached to a subnet, to a VM's network interface, or both. When both exist, traffic must be allowed by both: inbound passes the subnet NSG then the NIC NSG; outbound goes NIC then subnet. To diagnose, use Network Watcher's IP flow verify (tells you which rule allowed or denied a flow), view effective security rules on a NIC, and enable NSG/VNet flow logs to see real traffic.",
      },
      {
        heading: "Common Traps",
        content:
          "Adding an Allow rule with a higher priority number than an existing Deny — the Deny matches first. Allowing traffic on the NIC NSG but forgetting the subnet NSG blocks it. NSGs filter by IP and port, not by URL or hostname (use Azure Firewall for FQDN filtering). Denying all outbound traffic without allowing the service tags the platform needs (for example AzureMonitor or Storage) can break agents and pipelines — monitoring agents stop sending logs and pipelines can no longer reach storage.",
      },
    ],
  },

  // ── Azure Compute Services ──────────────────────────────────────────────
  {
    slug: "serverless-and-functions",
    title: "Serverless & Functions",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Lots of data engineering work is event-driven glue: a file lands, a message arrives, a timer fires. Azure Functions runs that code without you managing servers and scales automatically. Use case 1: Validating and moving a CSV as soon as it lands in a storage container (Blob or Event Grid trigger). Use case 2: Pulling data from a partner API every hour (Timer trigger). Use case 3: Orchestrating a fan-out where 50 files are processed in parallel and a summary step runs when all finish (Durable Functions). The GQ tests triggers, bindings, hosting plans and Durable Functions patterns.",
      },
      {
        heading: "Triggers and Bindings",
        content:
          "A trigger is what starts a function — every function has exactly one: HTTP, Timer (a CRON schedule), Blob, Event Grid, Queue Storage, Service Bus, Event Hubs or Cosmos DB change feed. Bindings connect the function to other services declaratively: input bindings read data in, output bindings write data out, so you don't write connection code yourself.",
        code: `# Python v2 programming model
import azure.functions as func
app = func.FunctionApp()

@app.blob_trigger(arg_name="blob", path="landing/{name}", connection="LakeConn")
@app.blob_output(arg_name="out", path="validated/{name}", connection="LakeConn")
def validate(blob: func.InputStream, out: func.Out[str]):
    text = blob.read().decode("utf-8")
    if text.strip():
        out.set(text)                  # output binding writes the blob

@app.timer_trigger(arg_name="timer", schedule="0 0 * * * *")   # top of every hour
def pull_partner_api(timer: func.TimerRequest):
    ...`,
      },
      {
        heading: "Hosting Plans",
        content:
          "Consumption: pay per execution and scale to zero, but cold starts and a time limit per execution (5 minutes by default, up to 10). Flex Consumption: serverless billing with faster scaling, VNet integration and longer runs. Premium: pre-warmed instances (no cold start), VNet integration, longer runs. Dedicated (App Service plan): runs on VMs you already pay for. Long or heavy data processing usually belongs in Databricks, Synapse or Data Factory instead of a function — they spread the work across many machines and have no per-execution time limit.",
      },
      {
        heading: "Durable Functions",
        content:
          "Durable Functions add reliable, stateful workflows. An orchestrator function describes the workflow and calls activity functions that do the work; the framework checkpoints progress so a crash or restart resumes where it left off. Common patterns: function chaining (step 1 → 2 → 3), fan-out/fan-in (run many activities in parallel, then aggregate), async HTTP APIs (start a long job and poll its status), monitor (periodic polling) and human interaction (wait for an approval event).",
        code: `# Classic (v1) model shown; the v2 model registers it with @app.orchestration_trigger
import azure.durable_functions as df

def orchestrator(context: df.DurableOrchestrationContext):
    files = yield context.call_activity("ListFiles", "landing/2026-12-07")
    # Fan out: process every file in parallel
    tasks = [context.call_activity("ProcessFile", f) for f in files]
    results = yield context.task_all(tasks)
    # Fan in: one summary step after all finish
    yield context.call_activity("WriteSummary", sum(results))

main = df.Orchestrator.create(orchestrator)`,
      },
      {
        heading: "Orchestrator Rules",
        content:
          "Orchestrators are replayed from their history to rebuild state, so their code must be deterministic — every replay has to make the same decisions as the first run, or the history no longer matches and the orchestration fails. Don't read the current time directly (use context.current_utc_datetime), don't generate random values or GUIDs directly, and don't do I/O such as HTTP calls or database reads inside the orchestrator — put that work in activity functions.",
      },
      {
        heading: "Common Traps",
        content:
          "Running a long transformation on the Consumption plan and hitting the execution timeout. Doing network calls inside an orchestrator, which breaks replay. Using Blob triggers on very high-volume containers — Event Grid triggers are faster and more reliable at scale. Storing connection strings in code instead of app settings (or better, identity-based connections) — the secret then sits in source control for anyone with repo access, and changing it means a redeploy.",
      },
    ],
  },
  {
    slug: "app-service-and-vm-deployment",
    title: "App Service & VM Deployment",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Not every data workload fits in a function. Some need a long-running API, some need full control of the operating system. Choosing between App Service and VMs — and scaling them correctly — affects cost, reliability and how much you have to maintain. Use case 1: Hosting an internal data API that serves curated datasets to other teams on App Service with autoscale. Use case 2: Running a legacy ETL tool that needs a specific OS and drivers on a VM. Use case 3: Deploying a new version with zero downtime using deployment slots. The GQ tests scaling rules, slots and when to choose each compute option.",
      },
      {
        heading: "App Service and App Service Plans",
        content:
          "App Service is a managed platform for web apps and APIs (Python, Java, .NET, Node, or containers). You don't patch the OS. The App Service plan defines the compute — region, tier and instance size — and several apps can share one plan (and its cost). Higher tiers add features: deployment slots and autoscale start at Standard; Premium adds more scale and performance.",
        code: `az appservice plan create --name plan-data-api --resource-group rg-data \\
  --sku P1v3 --is-linux
az webapp create --name data-api-prod --plan plan-data-api \\
  --resource-group rg-data --runtime "PYTHON:3.12"`,
      },
      {
        heading: "Scaling: Up vs Out, and Autoscale Rules",
        content:
          "Scaling up means a bigger instance (more CPU/RAM). Scaling out means more instances behind the built-in load balancer. Autoscale rules scale out and in based on metrics, such as adding an instance when average CPU is above 70% for 10 minutes and removing one when it's below 30%. Always set a minimum, a maximum and a cooldown so the app doesn't flap.",
        code: `az monitor autoscale create --resource-group rg-data --name api-autoscale \\
  --resource plan-data-api --resource-type Microsoft.Web/serverfarms \\
  --min-count 2 --max-count 6 --count 2

az monitor autoscale rule create --resource-group rg-data --autoscale-name api-autoscale \\
  --condition "CpuPercentage > 70 avg 10m" --scale out 1`,
      },
      {
        heading: "Deployment Slots",
        content:
          "A slot (such as staging) is a live copy of your app with its own URL. Deploy to staging, warm it up and test it, then swap with production — the swap is near-instant and easy to roll back by swapping again. Settings marked as slot settings stay with their slot (for example a staging database connection string).",
        code: `az webapp deployment slot create --name data-api-prod --resource-group rg-data --slot staging
# ...deploy and test the staging slot...
az webapp deployment slot swap --name data-api-prod --resource-group rg-data \\
  --slot staging --target-slot production`,
      },
      {
        heading: "Virtual Machines and Scale Sets",
        content:
          "VMs give full control of the OS, installed software and drivers — and with it, responsibility for patching, backups and security. Use them for workloads App Service can't run, such as self-hosted integration runtimes or legacy tools. VM Scale Sets run many identical VMs with autoscale. Stopping a VM from inside the OS keeps billing for compute; deallocating it (stop in the portal or az vm deallocate) stops compute charges. Give VMs a managed identity instead of storing credentials on disk, where anyone who gets into the VM — or a copy of its disk — can read them.",
        code: `az vm create --name vm-shir --resource-group rg-data --image Win2022Datacenter \\
  --size Standard_D4s_v5 --assign-identity
az vm deallocate --name vm-shir --resource-group rg-data   # stop paying for compute`,
      },
      {
        heading: "Choosing Compute and Common Traps",
        content:
          "Short, event-driven tasks → Functions. Long-running APIs or web apps → App Service. Full OS control → VMs. Large-scale data processing → Databricks, Synapse or Data Factory, not a VM you script yourself (they scale across many machines and you don't patch them). Traps: scaling up when the problem is concurrency (scale out instead), autoscale with no maximum (surprise bills), forgetting slot settings so a swap points production at the staging database (and staging at production's), and leaving VMs stopped but not deallocated.",
      },
    ],
  },

  // ── Power BI ────────────────────────────────────────────────────────────
  {
    slug: "relationships-and-schema-design",
    title: "Relationships & Schema Design",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "A Power BI report is only as good as its model. A clean star schema makes reports fast and numbers trustworthy; a tangled model produces wrong totals that nobody notices. Use case 1: A sales model with a Sales fact table and Date, Product, Customer and Store dimensions that every report can slice consistently. Use case 2: Comparing sales by order date and by ship date from the same Date table using an inactive relationship. Use case 3: Fixing a slow report caused by bi-directional relationships everywhere. The GQ tests cardinality, cross-filter direction, ambiguity and star vs snowflake design.",
      },
      {
        heading: "Star vs Snowflake",
        content:
          "A star schema has one or more fact tables (numeric events such as sales lines, with foreign keys) surrounded by dimension tables (descriptive attributes such as product name and category). A snowflake schema normalises dimensions into sub-tables (Product → Subcategory → Category). Power BI's engine works best with a star: fewer joins, simpler filter paths. Flatten snowflaked dimensions in Power Query where you can.",
        code: `            DimDate
               |
DimProduct — FactSales — DimCustomer
               |
            DimStore

Each dimension filters the fact table through a one-to-many relationship.`,
      },
      {
        heading: "Cardinality",
        content:
          "One-to-many (1:*) is the normal relationship: one row in the dimension (one product) relates to many rows in the fact table (many sales of it). The \"one\" side must have unique key values. One-to-one is rare and usually means the tables should be merged. Many-to-many (*:*) exists but makes results harder to reason about: one row can match several rows on each side, so the same amount appears under several items and a visual's total no longer equals the sum of its rows — prefer a bridge table between two one-to-many relationships.",
      },
      {
        heading: "Cross-Filter Direction",
        content:
          "Single direction (the default for 1:*) means the dimension filters the fact table, not the other way round. Both (bi-directional) lets filters flow both ways. Use Both sparingly: filters then flow back through the fact table into other dimensions, so picking a product can silently shrink a customer list or change another visual's total; it can also create ambiguous paths and slows queries. When you need it for one calculation, enable it temporarily in DAX with CROSSFILTER instead of on the model.",
        code: `Customers Who Bought =
CALCULATE(
    DISTINCTCOUNT(DimCustomer[CustomerKey]),
    CROSSFILTER(FactSales[CustomerKey], DimCustomer[CustomerKey], BOTH)
)`,
      },
      {
        heading: "Active vs Inactive Relationships and Ambiguity",
        content:
          "Only one active relationship can exist between two tables (or along one path). When a fact table has several dates — OrderDate and ShipDate — both relate to the Date table, but only one can be active; the other is inactive (dotted line) and is used in specific measures with USERELATIONSHIP. Ambiguity happens when there's more than one active filter path between two tables; Power BI blocks or deactivates relationships to avoid it.",
        code: `Sales by Ship Date =
CALCULATE(
    SUM(FactSales[Amount]),
    USERELATIONSHIP(FactSales[ShipDateKey], DimDate[DateKey])
)`,
      },
      {
        heading: "Optimising the Model and Common Traps",
        content:
          "Mark a proper Date table (one row per day, contiguous) so time intelligence works. Remove columns you don't report on, use integer surrogate keys instead of long text keys, and reduce high-cardinality columns such as timestamps (split date and time). Choose Import for speed, DirectQuery only when data must be real-time or is too large. Traps: blank rows appearing because fact keys have no match in the dimension, bi-directional filters creating circular paths, and auto date/time tables bloating the model.",
      },
    ],
  },
  {
    slug: "dax-measures-and-context",
    title: "DAX Measures & Context",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "DAX is the formula language behind every Power BI number. Understanding filter context and row context is the difference between measures that are right everywhere and measures that look right in one visual and wrong in another. Use case 1: A Total Sales measure that responds correctly to any slicer. Use case 2: Year-to-date sales and growth versus the same period last year. Use case 3: A \"% of all products\" measure that ignores the product filter for its denominator. The GQ tests measures vs calculated columns, CALCULATE, filter vs row context and time intelligence.",
      },
      {
        heading: "Calculated Columns vs Measures",
        content:
          "A calculated column is computed once per row at refresh time, stored in the model (using memory) and evaluated in row context — good for values you want to slice by, such as a price band. A measure is computed at query time for whatever cell is being shown, in filter context, and isn't stored — use measures for aggregations like totals, ratios and averages.",
        code: `-- Calculated column (row by row, stored)
Line Total = FactSales[Quantity] * FactSales[UnitPrice]

-- Measure (evaluated per visual cell)
Total Sales = SUM(FactSales[Amount])`,
      },
      {
        heading: "Filter Context and CALCULATE",
        content:
          "Filter context is the set of filters applied to a calculation: slicers, visual rows and columns, report filters. CALCULATE evaluates an expression in a modified filter context — its filter arguments add to, replace or remove existing filters. ALL / REMOVEFILTERS removes filters, which is how you build \"percent of total\".",
        code: `Red Sales = CALCULATE([Total Sales], DimProduct[Color] = "Red")

All Product Sales = CALCULATE([Total Sales], REMOVEFILTERS(DimProduct))

% of All Products = DIVIDE([Total Sales], [All Product Sales])   -- DIVIDE returns blank when the denominator is 0`,
      },
      {
        heading: "Row Context, Iterators and Context Transition",
        content:
          "Row context exists inside calculated columns and iterator functions (SUMX, AVERAGEX, FILTER) — it means \"the current row\". It does not filter other tables by itself — a calculated column on DimCustomer written as SUM(FactSales[Amount]) shows the grand total on every customer row. When CALCULATE (or a measure reference, which has an implicit CALCULATE) runs inside a row context, the current row is turned into a filter — this is context transition.",
        code: `-- Iterator: computes Quantity * Price per row, then sums
Revenue = SUMX(FactSales, FactSales[Quantity] * FactSales[UnitPrice])

-- Context transition: for each customer row, [Total Sales] is filtered to that customer
Customers Over 10k =
COUNTROWS(FILTER(DimCustomer, [Total Sales] > 10000))`,
      },
      {
        heading: "Time Intelligence",
        content:
          "Time intelligence functions need a proper, marked Date table with contiguous dates. TOTALYTD / DATESYTD give year-to-date, SAMEPERIODLASTYEAR and DATEADD shift periods, and PARALLELPERIOD returns whole periods. Use VAR to name intermediate results — it makes measures easier to read and avoids computing the same thing twice.",
        code: `Sales YTD = TOTALYTD([Total Sales], DimDate[Date])

Sales LY = CALCULATE([Total Sales], SAMEPERIODLASTYEAR(DimDate[Date]))

YoY Growth % =
VAR Current = [Total Sales]
VAR LastYear = [Sales LY]
RETURN DIVIDE(Current - LastYear, LastYear)`,
      },
      {
        heading: "Performance and Common Traps",
        content:
          "Prefer simple column filters in CALCULATE (Table[Col] = \"x\") over FILTER on an entire table, which iterates every row and gets slow on large tables. Use measures instead of calculated columns for aggregations to save memory. Traps: using SUM on a calculated column that should have been a measure, expecting row context to filter related tables without CALCULATE, using / instead of DIVIDE (dividing by zero or a blank shows Infinity, and 0 ÷ 0 shows NaN, in the visual; DIVIDE returns blank or your alternate result instead), and time intelligence silently returning blanks because the Date table has gaps or isn't marked.",
      },
    ],
  },
  {
    slug: "m-transformations-and-optimization",
    title: "M Transformations & Optimization",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Power Query (the M language) is where data is cleaned and shaped before it reaches the model. Writing it so the work is pushed to the source makes refreshes fast; writing it badly makes them crawl. Use case 1: Filtering a 200-million-row SQL table to the last two years so only the needed rows are imported. Use case 2: Reusing one custom function to clean dozens of identically shaped files. Use case 3: Keeping a scheduled refresh from failing because one bad value can't be converted to a number. The GQ tests query folding, parameters, custom functions and error handling.",
      },
      {
        heading: "How M Queries Are Built",
        content:
          "Every query is a let ... in expression: each step is a named variable that transforms the previous one, and the in clause returns the final step. The Power Query editor writes this code for you as you click, and you can edit it in the Advanced Editor. M is case-sensitive: Table.selectRows or a column typed as orderdate instead of OrderDate is an error, not a near match.",
        code: `let
    Source   = Sql.Database("sql-prod", "SalesDB"),
    Orders   = Source{[Schema = "dbo", Item = "Orders"]}[Data],
    Recent   = Table.SelectRows(Orders, each [OrderDate] >= #date(2025, 1, 1)),
    Selected = Table.SelectColumns(Recent, {"OrderID", "CustomerID", "Amount", "OrderDate"}),
    Typed    = Table.TransformColumnTypes(Selected, {{"Amount", type number}})
in
    Typed`,
      },
      {
        heading: "Query Folding",
        content:
          "Query folding means Power Query translates your steps into a single native query (such as SQL) that runs at the source, so only the final, filtered result is transferred. Filtering rows, removing columns, renaming, grouping and joining usually fold. Some steps break folding — after that, every remaining step runs locally on all the data. Check by right-clicking a step: if View Native Query is available, the step folds.",
      },
      {
        heading: "Keeping Folding Alive",
        content:
          "Put folding-friendly steps (filter, remove columns, group, merge with another table from the same source) as early as possible. Steps that commonly break folding include adding an index column, many custom M functions, Table.Buffer, combining data from different sources and some type conversions. If you need such a step, do it after the reductions, or move the logic into a SQL view at the source.",
      },
      {
        heading: "Parameters and Custom Functions",
        content:
          "Parameters make queries reusable — for example a server name per environment, or RangeStart and RangeEnd, which Power BI uses for incremental refresh (they must filter a date/time column so the filter folds). A custom function is a query that takes arguments; Invoke Custom Function applies it to every row, such as every file in a folder.",
        code: `// Incremental refresh filter — uses the RangeStart / RangeEnd parameters
Filtered = Table.SelectRows(Orders, each [ModifiedAt] >= RangeStart and [ModifiedAt] < RangeEnd)

// Custom function: clean one file
(file as binary) as table =>
let
    Csv     = Csv.Document(file, [Delimiter = ",", Encoding = 65001]),
    Headers = Table.PromoteHeaders(Csv),
    Trimmed = Table.TransformColumns(Headers, {{"Name", Text.Trim, type text}})
in
    Trimmed`,
      },
      {
        heading: "Error Handling and Common Traps",
        content:
          "try ... otherwise returns a fallback value instead of failing the whole refresh. Table.ReplaceErrorValues and Table.RemoveRowsWithErrors deal with errors column-wide (keep a separate errors query so bad rows are visible rather than silently dropped). Traps: changing types too early on raw text (a value like N/A becomes an error before you've had a chance to clean it), breaking folding with an early index column, filtering incremental refresh with >= on both ends (rows on the boundary load twice — use >= and <), and referencing a column name with different casing (the step fails with a column-not-found error and the whole refresh stops).",
        code: `SafeAmount = Table.AddColumn(Source, "AmountNum",
    each try Number.From([Amount]) otherwise null, type nullable number)`,
      },
    ],
  },
];
