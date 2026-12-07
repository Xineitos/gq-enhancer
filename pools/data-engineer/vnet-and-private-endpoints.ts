import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Virtual Networks and Subnets";
const B = "Service Endpoints";
const C = "Private Endpoints";
const D = "Private DNS: The Part Everyone Forgets";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer",
  topicSlug: "vnet-and-private-endpoints",
  idPrefix: "de.vnet",
  questions: [
    q(A, "What is an Azure Virtual Network (VNet)?", ["A VPN client", "A private, isolated network in Azure for your resources", "A storage account", "A DNS zone"], 1, "Defined by an address space."),
    q(A, "What is a subnet?", ["A separate VNet", "A range of IP addresses carved out of a VNet's address space", "A firewall", "A region"], 1, "Resources are placed in subnets."),
    q(A, "What does an address space like 10.0.0.0/16 provide?", ["16 addresses", "About 65,536 addresses for the VNet", "One address", "Public IPs"], 1, "Split it into subnets like 10.0.1.0/24."),
    q(A, "How many IP addresses does Azure reserve in each subnet?", ["0", "5", "1", "10"], 1, "First four and the last one."),
    q(A, "Can resources in different subnets of the same VNet talk by default?", ["No", "Yes — Azure routes between subnets in a VNet by default", "Only with VPN", "Only with public IPs"], 1, "Restrict with NSGs."),
    q(A, "What is VNet peering?", ["Merging VNets", "Connecting two VNets so resources communicate over Microsoft's backbone with private IPs", "A VPN to on-premises", "A DNS feature"], 1, "Address spaces must not overlap."),
    q(A, "Why must peered VNets have non-overlapping address spaces?", ["Billing", "Routing can't work if both use the same IP ranges", "Security", "It's optional"], 1, "Plan IP ranges early."),
    q(A, "Is VNet peering transitive (A↔B and B↔C means A↔C)?", ["Yes", "No — you need A↔C peering or a hub with routing", "Only in one region", "Only for storage"], 1, "Hub-and-spoke designs handle this."),
    q(A, "Which service connects an on-premises network to a VNet privately over a dedicated circuit?", ["Peering", "ExpressRoute", "Service endpoint", "Front Door"], 1, "Site-to-site VPN is the internet-based option."),
    q(A, "What is subnet delegation?", ["Giving a subnet away", "Dedicating a subnet to a specific Azure service, such as App Service integration", "Removing NSGs", "Creating DNS"], 1, "The service can then create resources there."),

    q(B, "What does a service endpoint do?", ["Gives a PaaS service a private IP", "Lets a subnet reach a PaaS service over the Azure backbone, and lets the service restrict access to that subnet", "Creates a VPN", "Blocks the internet"], 1, "The service keeps its public endpoint."),
    q(B, "With a service endpoint, what address does the storage account still use?", ["A private IP in your VNet", "Its public endpoint", "No address", "A NAT IP"], 1, "Traffic just takes an optimised route."),
    q(B, "Can on-premises networks use a service endpoint to reach the service?", ["Yes", "No — service endpoints only apply to traffic from the enabled VNet subnets", "Only via peering", "Only for SQL"], 1, "Private endpoints work from on-premises."),
    q(B, "What must you configure on the storage account to use a service endpoint for access control?", ["Nothing", "A network rule allowing the subnet (and usually deny other traffic)", "A private DNS zone", "A NIC"], 1, "Firewalls and virtual networks settings."),
    q(B, "Do service endpoints cost extra?", ["Yes, per GB", "No — they're free", "Per subnet hour", "Only in production"], 1, "Private endpoints are billed."),
    q(B, "Which is more restrictive and works across peering and on-premises?", ["Service endpoints", "Private endpoints", "Both equal", "Neither"], 1, "Private endpoints give a private IP."),
    q(B, "Where are service endpoints enabled?", ["On the storage account only", "On the subnet, per service type (e.g. Microsoft.Storage)", "On the NSG", "On DNS"], 1, "Then allowed on the service."),

    q(C, "What is a private endpoint?", ["A public IP", "A network interface with a private IP in your subnet that connects to a specific PaaS resource", "A firewall rule", "A route table"], 1, "Uses Azure Private Link."),
    q(C, "With a private endpoint, how does a VM reach the storage account?", ["Over the internet", "Through the private IP in the VNet", "Through a NAT gateway", "It can't"], 1, "Traffic stays private."),
    q(C, "After adding a private endpoint, what should you usually do to the service's public access?", ["Nothing", "Disable public network access", "Add more public IPs", "Delete the account"], 1, "Otherwise it's still reachable publicly."),
    q(C, "Can on-premises clients use a private endpoint?", ["No", "Yes — over VPN or ExpressRoute, with the right DNS", "Only with service endpoints", "Only in Azure"], 1, "A big advantage over service endpoints."),
    q(C, "Is a private endpoint tied to one specific resource?", ["No, the whole service", "Yes — e.g. one storage account's blob sub-resource", "Only per region", "Only per subscription"], 1, "Prevents data exfiltration to other accounts."),
    q(C, "Why might a data lake need separate private endpoints for blob and dfs?", ["It doesn't", "Each sub-resource (blob, dfs, file...) has its own endpoint and DNS name", "For billing", "For backups"], 1, "ADLS Gen2 tools use dfs."),
    q(C, "What is a managed private endpoint in Data Factory or Synapse?", ["A VM", "A private endpoint created in the service's managed VNet to reach your data stores", "A public IP", "A firewall"], 1, "Needs approval on the target resource."),
    q(C, "What must the resource owner do with a new private endpoint connection request?", ["Nothing", "Approve it (unless auto-approved)", "Delete it", "Tag it"], 1, "Pending connections don't work."),
    q(C, "What does Azure Private Link provide?", ["Public peering", "Private connectivity to PaaS services and your own services via private endpoints", "DNS", "Load balancing"], 1, "Private endpoints are built on it."),

    q(D, "Why is DNS critical for private endpoints?", ["It isn't", "Clients must resolve the service's normal name to the private IP, not the public one", "For billing", "For logging"], 1, "Otherwise traffic goes public."),
    q(D, "Which private DNS zone is used for blob private endpoints?", ["blob.core.windows.net", "privatelink.blob.core.windows.net", "private.blob.azure.com", "storage.internal"], 1, "A CNAME points to the privatelink name."),
    q(D, "What must a private DNS zone be linked to for VMs to use it?", ["The storage account", "The VNet(s) whose clients need to resolve it", "The NSG", "The subscription"], 1, "VNet links."),
    q(D, "nslookup mystorage.blob.core.windows.net from a VM returns a public IP after you add a private endpoint. Likely cause?", ["The endpoint is deleted", "The private DNS zone isn't linked to the VM's VNet (or custom DNS doesn't forward)", "The VM is off", "TLS"], 1, "Check DNS first."),
    q(D, "How do on-premises clients resolve private endpoint names?", ["They can't", "Conditional forwarding to an Azure DNS resolver or forwarder that uses the private zone", "Public DNS", "Hosts files only"], 1, "e.g. Azure DNS Private Resolver."),
    q(D, "Should apps connect using the privatelink hostname directly?", ["Yes", "No — use the normal service hostname; DNS returns the private IP", "Only for SQL", "Only for Key Vault"], 1, "Keeps TLS certificates valid."),
    q(D, "What's the special Azure DNS IP that VMs use by default?", ["8.8.8.8", "168.63.129.16", "10.0.0.1", "127.0.0.1"], 1, "Forward to it from custom DNS servers."),
    q(D, "A VNet uses custom DNS servers. What must they do for private endpoints to work?", ["Nothing", "Forward Azure service lookups to Azure DNS (168.63.129.16)", "Block privatelink", "Use public DNS"], 1, "Otherwise the private zone is ignored."),

    q(E, "A private endpoint is added but public access is left enabled. What's the risk?", ["None", "The resource is still reachable from the internet", "It's slower", "It costs more"], 1, "Disable public access."),
    q(E, "Two VNets with the same 10.0.0.0/16 range need peering. What happens?", ["It works", "Peering fails because address spaces overlap", "Azure renumbers them", "Only one direction works"], 1, "Plan IP ranges."),
    q(E, "A Databricks or Data Factory job can't reach a storage account after its firewall was enabled. Common fix?", ["Disable the firewall", "Use a managed private endpoint or allow the service's network properly", "Make it public", "Use Owner"], 1, "Network path, not RBAC."),
    q(E, "A VM can resolve the private IP but gets 403 reading blobs. What's left to check?", ["DNS", "RBAC data permissions or SAS/keys", "The subnet size", "Peering"], 1, "Networking works; authorisation doesn't."),
    q(E, "Why choose a /24 instead of a /29 for a subnet hosting many private endpoints?", ["No reason", "Each private endpoint uses an IP, and /29 leaves only 3 usable", "Billing", "DNS"], 1, "Remember the 5 reserved addresses."),
    q(E, "A spoke VNet can't reach a private endpoint in another spoke via the hub. Why?", ["DNS", "Peering isn't transitive — route through a hub firewall/NVA or peer directly", "NSGs always", "TLS"], 1, "Design hub routing."),
    q(E, "Is a service endpoint a private IP for the service?", ["Yes", "No — the service keeps its public IP", "Only for SQL", "Only in peered VNets"], 1, "That's a private endpoint."),
    q(E, "What should you test after setting up a private endpoint?", ["Only billing", "DNS resolution to the private IP, connectivity, and that public access is blocked", "Only the portal", "Nothing"], 1, "Check all three."),
    q(E, "Where do on-premises firewalls need to allow traffic for private endpoints?", ["The public service IP", "The private endpoint IP range in Azure", "Nowhere", "Port 22 only"], 1, "Traffic goes to the private IP."),
    q(E, "A team creates a private DNS zone in each subscription for blob. What problem can this cause?", ["None", "Duplicate zones lead to inconsistent resolution — centralise zones", "Billing only", "It's required"], 1, "Use a single shared zone per service."),
    q(E, "Which is the right order when locking down a data lake?", ["Disable public access first", "Create private endpoints and DNS, verify access, then disable public access", "Delete the lake", "Only NSGs"], 1, "Avoid locking yourself out."),
    q(E, "Why might Power BI service stop refreshing after the data source's public access is disabled?", ["It won't", "Power BI's cloud service needs a gateway or VNet data gateway to reach private sources", "DAX error", "Licensing"], 1, "Plan connectivity for every consumer."),
    q(E, "A NIC appears in your subnet after creating a private endpoint. Should you delete it?", ["Yes", "No — it's the private endpoint's network interface", "Only if unused", "Only in dev"], 1, "Managed by the endpoint."),
    q(A, "Can a VNet span multiple Azure regions?", ["Yes", "No — a VNet lives in one region (use peering across regions)", "Only with ExpressRoute", "Only in Europe"], 1, "Global peering connects regions."),
    q(C, "Does traffic to a private endpoint go over the public internet?", ["Yes", "No — it stays on the Microsoft backbone and your private network", "Only for blob", "Only on-premises"], 1, "That's the point."),
    q(D, "Which record type maps the service name to the privatelink name?", ["MX", "CNAME", "TXT", "SRV"], 1, "Then an A record in the private zone gives the private IP."),
  ],
};
