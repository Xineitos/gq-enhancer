import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "App Service and App Service Plans";
const B = "Scaling: Up vs Out, and Autoscale Rules";
const C = "Deployment Slots";
const D = "Virtual Machines and Scale Sets";
const E = "Choosing Compute and Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer",
  topicSlug: "app-service-and-vm-deployment",
  idPrefix: "de.app",
  questions: [
    q(A, "What is Azure App Service?", ["A database", "A managed platform (PaaS) for hosting web apps and APIs", "A VM image", "A DNS service"], 1, "Azure manages the OS and runtime."),
    q(A, "What is an App Service plan?", ["A pricing page", "The set of compute resources (VMs) that apps run on", "A deployment script", "A role"], 1, "Defines region, size and instance count."),
    q(A, "Several apps share one App Service plan. What do they share?", ["Nothing", "The same underlying VM instances and their CPU/memory", "Only DNS", "Only certificates"], 1, "A busy app can starve others."),
    q(A, "Who patches the OS for App Service?", ["You", "Azure", "Nobody", "The developer's laptop"], 1, "That's the PaaS benefit."),
    q(A, "Which tier is needed for deployment slots and autoscale?", ["Free", "Standard or higher", "Shared", "Basic"], 1, "Basic has manual scale only."),
    q(A, "Where should an App Service read configuration like connection strings?", ["Hard-coded", "Application settings (environment variables), with Key Vault references for secrets", "A text file in wwwroot", "Logs"], 1, "Settings are injected as env vars."),
    q(A, "What does 'Always On' do?", ["Prevents deletion", "Keeps the app loaded so it doesn't idle out (and avoids cold starts)", "Turns on logging", "Enables slots"], 1, "Needed for continuous WebJobs."),
    q(A, "What does VNet integration on App Service enable?", ["Inbound private access", "Outbound access from the app to resources in a VNet", "Free scaling", "Slots"], 1, "Use private endpoints for inbound."),

    q(B, "What is scaling up?", ["Adding instances", "Moving to a bigger tier/size (more CPU and memory per instance)", "Adding regions", "Adding slots"], 1, "Vertical scaling."),
    q(B, "What is scaling out?", ["A bigger VM", "Adding more instances", "Changing region", "Upgrading the OS"], 1, "Horizontal scaling."),
    q(B, "What does an autoscale rule like 'CPU > 70% for 10 minutes → add 1 instance' do?", ["Scales up", "Scales out automatically when the condition is met", "Scales in", "Restarts the app"], 1, "Metric-based autoscale."),
    q(B, "Why pair a scale-out rule with a scale-in rule?", ["Required syntax", "Otherwise instances are added but never removed, increasing cost", "Faster", "Security"], 1, "Balance both directions."),
    q(B, "What's the purpose of an autoscale cool-down period?", ["Logging", "Waiting before the next scale action to avoid flapping", "Encrypting", "Patching"], 1, "Lets metrics settle."),
    q(B, "Which is more resilient: 1 large instance or 3 smaller instances?", ["1 large", "3 smaller — if one fails, the others keep serving", "Same", "Neither"], 1, "Scale out for availability."),
    q(B, "Why must apps be stateless to scale out well?", ["Style", "Requests can hit any instance, so session state must live elsewhere", "Billing", "Slots"], 1, "Use Redis or a database."),
    q(B, "Can you scale on a schedule, e.g. more instances during business hours?", ["No", "Yes — schedule-based autoscale profiles", "Only manually", "Only for VMs"], 1, "Predictable demand."),
    q(B, "What are the minimum, maximum and default instance counts in autoscale for?", ["Billing reports", "Bounds that keep scaling within safe limits", "Logs", "Slots"], 1, "Cap costs and guarantee capacity."),

    q(C, "What is a deployment slot?", ["A backup", "A separate live instance of the app (e.g. staging) with its own hostname", "A plan", "A VM"], 1, "Share the same App Service plan."),
    q(C, "What does a slot swap do?", ["Copies files", "Swaps the staging and production slots, routing traffic to the new version without downtime", "Deletes staging", "Restarts production"], 1, "Warm-up happens before the switch."),
    q(C, "Why deploy to staging and then swap?", ["Cheaper", "Validate and warm up the new version first; roll back by swapping again", "Required", "Faster builds"], 1, "Zero-downtime deployments."),
    q(C, "What is a slot setting (sticky setting)?", ["A setting copied on swap", "A setting that stays with the slot and doesn't move during a swap", "A deleted setting", "A secret"], 1, "e.g. a staging database connection."),
    q(C, "How do you roll back a bad release after swapping?", ["Rebuild", "Swap again — the previous version is now in the staging slot", "Delete the app", "Restore a backup only"], 1, "Fast rollback."),
    q(C, "What is 'swap with preview'?", ["A screenshot", "Applying production settings to staging first so you can validate before completing the swap", "A cost estimate", "A test plan"], 1, "Multi-phase swap."),
    q(C, "Can you route a percentage of traffic to a slot?", ["No", "Yes — testing in production with traffic routing", "Only 50%", "Only for VMs"], 1, "Canary-style testing."),
    q(C, "Do slots cost extra compute?", ["Yes, a new plan each", "They run on the same plan's instances", "Only during swap", "They're free and isolated"], 1, "Shared resources."),

    q(D, "What is an Azure Virtual Machine?", ["A PaaS app", "IaaS compute where you manage the OS, patches and software", "A function", "A container registry"], 1, "Most control, most responsibility."),
    q(D, "What is a Virtual Machine Scale Set?", ["A backup", "A group of identical, load-balanced VMs that can autoscale", "A VNet", "A disk"], 1, "Scale out VMs."),
    q(D, "What are availability zones?", ["Billing regions", "Physically separate datacenters within a region", "VNets", "Resource groups"], 1, "Spread VMs to survive a datacenter failure."),
    q(D, "What's the benefit of deploying VMs across availability zones?", ["Cheaper", "Higher availability if one zone fails", "Faster disks", "Fewer patches"], 1, "Zone redundancy."),
    q(D, "What does 'deallocate' a VM do?", ["Deletes it", "Stops it and releases compute so you stop paying for it (disks still billed)", "Restarts", "Resizes"], 1, "Stopping from inside the OS doesn't deallocate."),
    q(D, "What is a custom VM image used for?", ["Billing", "Creating many VMs with the same pre-installed software", "Networking", "Security only"], 1, "e.g. via Azure Compute Gallery."),
    q(D, "Which is the most secure way to administer a VM without public RDP/SSH?", ["Public IP with port 22 open", "Azure Bastion", "Email credentials", "Disable the NSG"], 1, "Browser-based access over TLS."),
    q(D, "What does cloud-init or a Custom Script Extension do on a new VM?", ["Bills it", "Runs setup scripts to configure the VM at deployment", "Deletes it", "Moves it"], 1, "Automates configuration."),
    q(D, "What are Spot VMs good for?", ["Production databases", "Interruptible workloads like batch jobs, at a big discount", "Domain controllers", "Always-on APIs"], 1, "Azure can evict them."),

    q(E, "Which is the best fit for a standard REST API with minimal ops work?", ["VMs", "App Service (or Container Apps)", "Bare metal", "Functions only"], 1, "PaaS reduces maintenance."),
    q(E, "Which suits software that needs a specific OS configuration and kernel drivers?", ["App Service", "Virtual Machines", "Functions", "Static Web Apps"], 1, "Full OS control."),
    q(E, "Which suits short event-driven tasks that run occasionally?", ["VMs", "Azure Functions", "App Service Isolated", "Dedicated hosts"], 1, "Pay per execution."),
    q(E, "A noisy app slows other apps on the same App Service plan. Fix?", ["Add slots", "Move it to its own plan or scale the plan", "Disable logs", "Restart daily"], 1, "Apps share plan resources."),
    q(E, "A swap moved the staging database connection into production. What should it have been?", ["A normal setting", "A deployment slot setting (sticky)", "A secret in code", "Removed"], 1, "Mark slot-specific settings."),
    q(E, "Why does stopping a VM from inside the OS still incur compute charges?", ["It doesn't", "The VM is still allocated — deallocate it from Azure", "Disk only", "Network only"], 1, "Stopped (allocated) vs deallocated."),
    q(E, "Session data stored in App Service memory disappears when scaling out. Why?", ["Bug", "Each instance has its own memory — use a shared store", "Slots", "DNS"], 1, "Stateless design."),
    q(E, "Autoscale keeps adding and removing instances every few minutes. Likely cause?", ["Too many slots", "Thresholds too close together or no cool-down — flapping", "DNS", "RBAC"], 1, "Widen thresholds."),
    q(E, "Which deployment approach gives zero downtime on App Service?", ["Stop, deploy, start", "Deploy to a staging slot, warm up, then swap", "FTP into production", "Delete and recreate"], 1, "Slots."),
    q(E, "A team runs a 24/7 VM for a job that runs 10 minutes per night. Better option?", ["Bigger VM", "Functions, Container Apps jobs or a scheduled start/stop", "Two VMs", "Keep it"], 1, "Don't pay for idle compute."),
    q(E, "Who is responsible for patching a VM's operating system?", ["Azure", "You (the customer), possibly with Azure Update Manager", "Nobody", "Microsoft support"], 1, "IaaS shared responsibility."),
    q(E, "Is scaling up instant and free of restarts?", ["Always", "Changing tiers can restart the app — plan for it", "Never", "Only for VMs"], 1, "Test in staging."),
    q(E, "What's the risk of a single VM with no availability zone or set?", ["None", "Maintenance or hardware failure causes downtime", "Higher cost", "No DNS"], 1, "Use zones or scale sets."),
    q(E, "Which tier provides isolated, single-tenant App Service in your VNet?", ["Basic", "Isolated (App Service Environment)", "Free", "Shared"], 1, "Highest isolation."),
    q(A, "What runtime stacks can App Service host?", ["Only .NET", ".NET, Java, Node.js, Python, PHP and custom containers", "Only static HTML", "Only Windows apps"], 1, "Windows or Linux."),
    q(D, "What is a managed disk?", ["A file share", "A block storage volume for a VM managed by Azure", "A blob container", "A database"], 1, "OS and data disks."),
  ],
};
