import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Security Rules and Priority";
const B = "Default Rules";
const C = "Service Tags and Application Security Groups";
const D = "Subnet + NIC NSGs and Diagnosing Connectivity";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer",
  topicSlug: "nsg-and-traffic-control",
  idPrefix: "de.nsg",
  questions: [
    q(A, "What is a Network Security Group (NSG)?", ["A user group", "A set of rules that allow or deny network traffic to and from Azure resources", "A VPN", "A DNS zone"], 1, "A stateful packet filter."),
    q(A, "Which five values describe an NSG rule's match (the 5-tuple)?", ["User, role, scope, time, region", "Source, source port, destination, destination port, protocol", "IP, DNS, TLS, port, user", "Name, tag, region, size, cost"], 1, "Plus direction, priority and action."),
    q(A, "How are NSG rules evaluated?", ["All at once", "In priority order, lowest number first; the first match wins", "Highest number first", "Randomly"], 1, "Processing stops at the first match."),
    q(A, "What is the valid priority range for custom rules?", ["1–100", "100–4096", "0–65535", "1–10"], 1, "Defaults use 65000+."),
    q(A, "Rule 100 allows port 443 from Internet; rule 200 denies all inbound. Is HTTPS from the internet allowed?", ["No", "Yes — 100 matches first", "Only on weekends", "Depends on DNS"], 1, "Lower number wins."),
    q(A, "Rule 100 denies all inbound; rule 200 allows 443. Is HTTPS allowed?", ["Yes", "No — the deny at 100 matches first", "Sometimes", "Only from Azure"], 1, "Order matters."),
    q(A, "Are NSGs stateful?", ["No", "Yes — return traffic for an allowed connection is allowed automatically", "Only outbound", "Only for UDP"], 1, "You don't need a matching reverse rule."),
    q(A, "What actions can an NSG rule take?", ["Log or ignore", "Allow or Deny", "Encrypt or decrypt", "Route or drop"], 1, "Two actions only."),
    q(A, "Which direction do inbound rules apply to?", ["Traffic leaving the resource", "Traffic arriving at the resource", "Both", "Neither"], 1, "Outbound rules cover the other way."),
    q(A, "Why leave gaps between priorities like 100, 110, 120?", ["Required", "So you can insert rules later without renumbering", "Faster processing", "Billing"], 1, "Good habit."),

    q(B, "What does the default rule AllowVNetInBound allow?", ["Internet traffic", "Traffic from within the virtual network (and peered/connected networks)", "Nothing", "Only SSH"], 1, "Uses the VirtualNetwork service tag."),
    q(B, "What does the default rule AllowAzureLoadBalancerInBound allow?", ["All traffic", "Health probes from the Azure load balancer", "Internet", "VPN"], 1, "Needed for load balancing."),
    q(B, "What does the default rule DenyAllInBound do?", ["Allows everything", "Denies any inbound traffic not matched by an earlier rule", "Denies outbound", "Logs only"], 1, "Priority 65500."),
    q(B, "Is outbound internet access allowed by default?", ["No", "Yes — AllowInternetOutBound", "Only HTTPS", "Only DNS"], 1, "Restrict it with your own rules."),
    q(B, "Can you delete default NSG rules?", ["Yes", "No — but you can override them with higher-priority (lower number) rules", "Only outbound", "Only in dev"], 1, "They're always present."),
    q(B, "With only default rules, can a VM receive RDP from the internet?", ["Yes", "No — DenyAllInBound blocks it", "Only on port 3389", "Only with a public IP"], 1, "You'd need an allow rule (preferably not open to all)."),
    q(B, "What priority do default rules use?", ["100", "65000–65500", "1", "4096"], 1, "Always last."),

    q(C, "What is a service tag?", ["A resource tag", "A named group of IP prefixes for an Azure service, maintained by Microsoft", "A DNS record", "A user group"], 1, "e.g. Storage, AzureCloud, Internet."),
    q(C, "Why use the service tag Storage.WestEurope in an outbound rule?", ["Style", "To allow storage traffic in that region without maintaining IP lists", "Billing", "Encryption"], 1, "Microsoft keeps the IPs up to date."),
    q(C, "What does the VirtualNetwork service tag include?", ["Only your subnet", "The VNet address space plus connected networks (peered, VPN)", "The internet", "Azure only"], 1, "Broader than many expect."),
    q(C, "What is an Application Security Group (ASG)?", ["A firewall", "A logical group of NICs (VMs) used as a source or destination in NSG rules", "A role", "A subnet"], 1, "e.g. 'web' and 'db' groups."),
    q(C, "Why use ASGs instead of IP addresses?", ["Faster", "Rules follow the workload role, not IPs that change", "Required", "Cheaper"], 1, "Add a VM to the group and it inherits the rules."),
    q(C, "Which rule lets only web servers reach the database on 1433?", ["Allow Any → db:1433", "Allow source ASG web → destination ASG db, port 1433", "Deny all", "Allow Internet → db"], 1, "Role-based network rules."),
    q(C, "What does the Internet service tag represent?", ["Azure services", "Address space outside the VNet reachable through the public internet", "Your on-premises network", "DNS"], 1, "Used in default outbound rules."),
    q(C, "Which service tag lets traffic to Azure SQL in any region?", ["Storage", "Sql", "AzureCloud", "Internet"], 1, "Regional variants exist too."),

    q(D, "Where can an NSG be associated?", ["Only VMs", "A subnet, a network interface (NIC), or both", "Only VNets", "Only storage"], 1, "Both levels are evaluated."),
    q(D, "For inbound traffic with NSGs on both subnet and NIC, what's the evaluation order?", ["NIC then subnet", "Subnet NSG first, then the NIC NSG", "Only the NIC", "Only the subnet"], 1, "Both must allow it."),
    q(D, "For outbound traffic, what's the order?", ["Subnet then NIC", "NIC NSG first, then the subnet NSG", "Only the subnet", "Random"], 1, "The reverse of inbound."),
    q(D, "The subnet NSG allows port 443 but the NIC NSG denies it. Is traffic allowed?", ["Yes", "No — both must allow", "Only outbound", "Only from Azure"], 1, "Most restrictive wins."),
    q(D, "Which Network Watcher tool tells you which rule allowed or denied a packet?", ["Connection monitor", "IP flow verify", "Packet capture", "Traffic analytics"], 1, "Test a specific 5-tuple."),
    q(D, "How do you see the combined rules actually applied to a NIC?", ["The activity log", "Effective security rules", "Metrics", "Policy compliance"], 1, "Merges subnet and NIC NSGs."),
    q(D, "What do NSG flow logs record?", ["Passwords", "Information about IP traffic allowed or denied by NSGs", "DNS queries", "CPU usage"], 1, "Feed into traffic analytics."),
    q(D, "Which tool tests reachability from a VM to a destination and reports the hop that blocks it?", ["IP flow verify only", "Connection troubleshoot", "Advisor", "Cost analysis"], 1, "Covers NSGs, routes and more."),
    q(D, "Is it usually simpler to apply NSGs at the subnet level?", ["No", "Yes — consistent rules for every resource in the subnet; NIC NSGs for exceptions", "Never", "Only for VMs"], 1, "Fewer places to look."),

    q(E, "A rule allows RDP 3389 from Any. What's the risk?", ["None", "Anyone on the internet can attempt to log in", "It's slow", "It's blocked anyway"], 1, "Use Bastion or restrict the source."),
    q(E, "You add an allow rule at priority 4000, but traffic is still denied. Why?", ["Typo", "A deny rule with a lower number matches first", "NSGs are off", "DNS"], 1, "Check priorities."),
    q(E, "A VM can't reach a storage account after a 'Deny Internet outbound' rule. Why?", ["Storage is down", "Storage public endpoints are on the internet — allow the Storage service tag or use a private endpoint", "DNS", "RBAC"], 1, "Service tags help."),
    q(E, "Do NSGs filter traffic between two VMs in the same subnet?", ["No", "Yes — rules apply to traffic within the subnet too", "Only outbound", "Only with ASGs"], 1, "AllowVNetInBound permits it by default."),
    q(E, "Is an NSG a replacement for Azure Firewall?", ["Yes", "No — NSGs filter by IP/port; Azure Firewall adds FQDN filtering, threat intel and central control", "Only in hubs", "Only for PaaS"], 1, "Often used together."),
    q(E, "Can an NSG rule filter by domain name like *.github.com?", ["Yes", "No — NSGs use IPs, ports and service tags", "Only outbound", "Only with ASGs"], 1, "Use Azure Firewall for FQDNs."),
    q(E, "You allowed inbound 443 but replies don't come back. Do you need an outbound rule?", ["Yes always", "No — NSGs are stateful; look elsewhere (routes, the app, the NIC NSG)", "Only for UDP", "Only for HTTPS"], 1, "Return traffic is automatic."),
    q(E, "Can an NSG be associated with a private endpoint's subnet to filter its traffic?", ["Never", "Yes, if network policies for private endpoints are enabled on the subnet", "Only NIC level", "Only outbound"], 1, "Disabled by default historically."),
    q(E, "Why avoid 'Any' as both source and destination in allow rules?", ["Speed", "It defeats the purpose of filtering", "Billing", "It's invalid"], 1, "Be specific."),
    q(E, "A health probe fails after a custom 'Deny all inbound' at priority 100. Fix?", ["Remove the load balancer", "Allow the AzureLoadBalancer service tag at a higher priority than the deny", "Restart", "Add a public IP"], 1, "Probes need inbound access."),
    q(E, "Where do you start when a data pipeline VM can't connect to a database?", ["Rebuild the VM", "Check DNS, then effective NSG rules / IP flow verify, then the database firewall", "Increase VM size", "Change region"], 1, "Work through the path."),
    q(E, "Which is better for allowing a CI system with changing IPs to reach a VM?", ["Open 22 to Any", "Use a jump box/Bastion or private agents instead of public rules", "Disable the NSG", "Rotate IPs"], 1, "Don't open management ports widely."),
    q(E, "How many NSGs can apply to a single NIC's traffic at most?", ["One", "Two — one on the subnet and one on the NIC", "Unlimited", "Three"], 1, "Both are evaluated."),
    q(E, "Does an NSG on a subnet affect traffic to Azure PaaS services without VNet integration?", ["Yes", "No — it only filters traffic through that subnet's resources", "Always", "Only storage"], 1, "PaaS public endpoints aren't in your subnet."),
    q(A, "Which protocols can an NSG rule specify?", ["Only TCP", "TCP, UDP, ICMP or Any", "Only HTTP", "Only HTTPS"], 1, "Plus ESP/AH in some cases."),
    q(C, "Can an ASG contain NICs from different VNets?", ["Yes", "No — NICs in an ASG must be in the same VNet", "Only peered", "Only in one subnet"], 1, "ASGs are VNet-scoped."),
  ],
};
