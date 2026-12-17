import type { SecurityNoteEntry } from "@/types/security-notes";
import { diagram, figure, h, list, p, part, table } from "../reading";

export const authenticationNote: SecurityNoteEntry = {
  slug: "authentication", folderSlug: "active-directory", folderTitle: "Active Directory",
  title: "Authentication and Windows Permissions",
  summary: "Follow Mohamed’s sign-in with NTLM and Kerberos, then see how Windows uses account identifiers and group membership to check access.",
  publishedAt: "2026-12-17", updatedAt: "2026-12-17", difficulty: "Foundations", readingTime: 9,
  tags: ["Security", "Active Directory", "Windows", "NTLM", "Kerberos", "SID"],
  protocolBadge: "Authentication", ports: "Multiple", daemon: "KDC", quickFacts: [], inspectors: {},
  diagrams: [
    diagram("ad-ntlm", "ntlm", "NTLM · A domain account on a file server", "The client and file server exchange a request, a challenge and a response. The domain controller validates the response for the file server."),
    diagram("ad-kerberos", "kerberos", "Kerberos · Two tickets with different jobs", "The client obtains a TGT from the authentication service, uses it to request a service ticket from the ticket-granting service and presents the service ticket to the file server."),
    diagram("ad-identities", "accounts", "The same username in two places", "DESKTOP01 manages one account named Mohamed. The COMPANY domain manages a different account with the same name."),
    diagram("ad-sid", "sid", "An account SID, split at the last hyphen", "The computer or domain SID is S-1-5-21-111111-222222-333333. The account RID is 1002."),
    diagram("ad-groups", "groups", "Administrative groups and operator groups", "Domain, Enterprise and Schema Admins have different scopes. Backup, Server, Account and Print Operators have more specific responsibilities."),
    diagram("ad-credentials", "credentials", "Local accounts, logon sessions and domain accounts", "On a workstation, SAM holds local account data and LSASS manages authentication and sessions. A domain controller stores domain data in NTDS.dit.")
  ],
  parts: [
    part("identity", "01. Authentication and Authorization", [
      p("Imagine that Mohamed signs in successfully but gets “Access denied” when he tries to open a file in Finance. If Windows knows who he is, why can’t he open the file?"),
      table("access-check", ["Question", "What Windows checks"], [
        ["Who are you?", "Authentication verifies Mohamed’s identity."],
        ["What can you access?", "Authorization checks whether Mohamed has permission to read the file."]
      ]),
      p("Let’s look at two ways to answer the first question. NTLM uses a challenge and a response. Kerberos uses tickets.")
    ]),
    part("ntlm", "02. NTLM Authentication", [
      p("NTLM (NT LAN Manager) allows a client to prove its identity without sending the user’s password directly."),
      h("How does it work?"),
      p("Imagine that Mohamed wants to access a file server using his domain account."),
      figure("ad-ntlm"),
      table("ntlm-messages", ["Message", "What happens"], [
        ["1 · Request", "The client requests authentication from the file server."],
        ["2 · Challenge", "The file server sends the client a random value."],
        ["3 · Response", "The client calculates a response using the challenge and a password-derived secret."],
        ["4 · Validation", "The file server asks a domain controller to validate the response."],
        ["5 · Result", "The domain controller returns the authentication result to the file server."]
      ]),
      p("If authentication is successful, the file server checks Mohamed's permissions to determine whether he can access the requested resource."),
      h("What is the challenge?"),
      p("The server generates a random value to tie the response to this authentication attempt. A password salt serves a different purpose. It is used when deriving a value from a password for storage."),
      h("Is the password transmitted?"),
      p("No. During normal NTLM authentication, the client sends the calculated response. It keeps both the plaintext password and the raw password hash out of the exchange.")
    ]),
    part("kerberos", "03. Kerberos Authentication", [
      p("Kerberos is a ticket-based authentication protocol that allows users to authenticate and access network services using tickets instead of repeatedly providing their passwords. It is the preferred authentication protocol in Active Directory environments."),
      h("The main idea"),
      p("Imagine that Mohamed wants to access a file server. Instead of authenticating directly with the file server using his password, Mohamed requests a ticket from a central authority."),
      p("Once Mohamed obtains the appropriate ticket, he presents it to the file server to authenticate and access the requested resource, provided he has the required permissions."),
      h("What is the Key Distribution Center?"),
      p("In Active Directory, the Key Distribution Center (KDC) runs on the domain controller. It has two main services."),
      table("kdc", ["Service", "Responsibility"], [
        ["AS", "The Authentication Service handles initial authentication and issues a ticket-granting ticket (TGT)."],
        ["TGS", "The Ticket-Granting Service validates the TGT and issues a service ticket (ST) for the requested service."]
      ]),
      figure("ad-kerberos"),
      h("Which ticket goes where?"),
      list("Mohamed’s client uses the TGT to request service tickets from the KDC.",
        "It presents the service ticket to the file server. A service principal name (SPN) identifies the service instance."),
      p("If Mohamed needs another service, his client can use its valid TGT to request a ticket for that service. Each service still checks his permissions.")
    ]),
    part("accounts", "04. Windows Accounts and Security Contexts", [
      h("Local user or domain user?"),
      p("Imagine that Mohamed has a personal computer that is not connected to an Active Directory domain. When Mohamed creates a Windows account, this account is created and managed locally on his computer."),
      p("However, when Mohamed joins a company that uses Active Directory, Mahmoud can create a domain account for him. Mohamed can then use this account to access authorized computers and resources within the domain."),
      figure("ad-identities"),
      table("user-names", ["Account", "Username format", "Example"], [
        ["Local", "`COMPUTER\\Username`", "`DESKTOP01\\Mohamed`"],
        ["Domain", "`DOMAIN\\Username`", "`COMPANY\\Mohamed`"]
      ]),
      h("Workgroup or domain?"),
      p("When a Windows computer is not joined to an Active Directory domain, it can operate as part of a workgroup. Each computer manages its own local accounts and security settings. Many Windows installations use `WORKGROUP` as the default name."),
      p("A workgroup operates without Active Directory. Joining a domain allows central management of users, computers and policies. The computer can still have local accounts."),
      h("Identity and local privileges"),
      p("Being a local user or a domain user does not necessarily determine the account's privileges. Both can have administrative or standard user permissions on a computer."),
      table("contexts", ["Security context", "What it means on this computer"], [
        ["Standard user", "Limited permissions for everyday work."],
        ["Administrator", "A local or domain account with administrative rights on the computer."],
        ["SYSTEM", "A highly privileged built-in identity used by Windows and certain services."]
      ]),
      h("Administrator and SYSTEM"),
      p("An administrator signs in with a user account. A Windows service may run as `NT AUTHORITY\\SYSTEM`. Those are different identities even when both can perform administrative tasks."),
      h("Understanding your own Windows identity"),
      p("Windows uses an access token to describe a process’s security context. The `whoami` utility reports the current identity. Its detailed output distinguishes the account name and SID, group memberships and privileges in the current token.")
    ]),
    part("sid", "05. Security Identifiers and Relative Identifiers", [
      p("Imagine that Ahmed creates a user account for John and later decides to change John's username. How does Windows recognize that this is still the same account?"),
      p("A SID is a unique identifier used by Windows to identify security principals, such as users, computers, and security groups. Renaming John’s account leaves its SID unchanged."),
      figure("ad-sid"),
      p("For a regular local or domain account, the final component is the relative identifier (RID). It identifies the account within the issuing computer or domain. You can’t read John’s permissions from that number."),
      h("Well-known RIDs"),
      table("rids", ["RID", "Account or group"], [
        ["500", "Built-in Administrator"], ["501", "Built-in Guest"], ["512", "Domain Admins"],
        ["513", "Domain Users"], ["515", "Domain Computers"], ["516", "Domain Controllers"],
        ["518", "Schema Admins"], ["519", "Enterprise Admins"]
      ])
    ]),
    part("groups", "06. Local Groups and Domain Groups", [
      p("Imagine that Ahmed wants to give John administrative permissions on a single computer without granting him administrative access to the entire domain."),
      table("group-location", ["Feature", "Local groups", "Domain groups"], [
        ["Location", "Local computer", "Active Directory"],
        ["Management", "On the computer", "Centrally in the directory"],
        ["Purpose", "Access on this computer", "Access to local and network resources"],
        ["Members", "Eligible local or domain identities", "Eligible identities according to group scope"],
        ["Example", "Local Administrators", "Domain Admins"]
      ]),
      p("John can belong to the local Administrators group on one workstation while remaining a regular domain user. He does not need to belong to Domain Admins."),
      h("What do the predefined groups do?"),
      p("Active Directory provides several predefined security groups with different administrative responsibilities."),
      figure("ad-groups"),
      table("ad-groups", ["Group", "Main responsibility"], [
        ["Domain Users", "Regular domain user membership"],
        ["Domain Admins", "Administration of one domain"],
        ["Enterprise Admins", "Forest-wide administration"],
        ["Schema Admins", "Changes to the Active Directory schema"],
        ["Backup Operators", "Backup and restoration"],
        ["Server Operators", "Certain administrative tasks on domain controllers"],
        ["Account Operators", "Management of certain accounts and groups"],
        ["Print Operators", "Printer administration on domain controllers"]
      ]),
      h("What is the Active Directory schema?"),
      p("The schema defines the structure of Active Directory objects, while security groups help determine access and administrative permissions."),
      list("Object classes define which kinds of objects can exist.", "Attributes define what information an object can contain."),
      table("schema", ["Object class", "Example attributes"], [
        ["User", "Username, email address, display name"], ["Computer", "Computer name, operating system"], ["Group", "Group name, members"]
      ])
    ]),
    part("credentials", "07. Windows Credential Management", [
      h("Where does Windows store credentials?"),
      p("Windows uses different components to store or manage credentials depending on the account type and authentication process."),
      figure("ad-credentials"),
      table("credential-components", ["Component", "Role"], [
        ["SAM", "The Security Accounts Manager stores local account information and password hashes."],
        ["NTDS.dit", "The AD DS database stores domain objects and protected credential information."],
        ["LSASS", "The Local Security Authority Subsystem Service handles authentication and manages logon sessions."]
      ]),
      h("Why is LSASS critical?"),
      p("The Windows process `lsass.exe` helps enforce security policy. The sensitive data associated with a logon session depends on the authentication method and Windows configuration."),
      table("session-data", ["Credential type", "Description"], [
        ["NT hashes", "Password-derived values used in NTLM authentication"],
        ["Kerberos tickets", "Ticket-granting tickets and service tickets"],
        ["Plaintext passwords", "May be present under certain legacy configurations"]
      ]),
      h("What makes credential exposure dangerous?"),
      p("LSASS credential dumping refers to the theft of sensitive authentication data from the process’s memory. Exposure can lead to impersonation, unauthorized access, privilege escalation and lateral movement."),
      h("What does replication have to do with credentials?"),
      p("Remember DC01 and DC02 from the first article? They replicate changes to keep their copies of the directory in sync. DCSync refers to abuse of directory replication rights that can expose protected domain credentials."),
      p("Backup privileges and replication rights are separate. Membership in Backup Operators alone does not grant directory replication rights.")
    ]),
    part("services", "08. Essential Services and Protocols", [
      p("Active Directory relies on several network services and protocols for authentication, directory access, resource sharing, and remote management."),
      table("services", ["Service", "Main purpose"], [
        ["DNS", "Resolves names and helps clients locate domain controllers through SRV records."],
        ["Kerberos", "Provides ticket-based authentication."],
        ["LDAP", "Lets applications read and manage directory entries."],
        ["SMB", "Provides access to shared files, folders and printers."],
        ["Global Catalog", "Supports searches across domains in the forest."],
        ["RPC", "Lets processes request operations from remote processes or computers."],
        ["WinRM", "Supports Windows remote management, including PowerShell remoting."]
      ]),
      h("Common service ports"),
      table("service-ports", ["Port", "Transport", "Service and purpose"], [
        ["53", "TCP/UDP", "DNS name resolution and service discovery"],
        ["88", "TCP/UDP", "Kerberos authentication"], ["135", "TCP", "RPC endpoint mapper"],
        ["139", "TCP", "Legacy SMB over NetBIOS"], ["389", "TCP/UDP", "LDAP queries over TCP and DC discovery via CLDAP over UDP"],
        ["445", "TCP", "SMB resource sharing"], ["464", "TCP/UDP", "Kerberos password changes"],
        ["636", "TCP", "LDAP over TLS"], ["3268", "TCP", "Global Catalog searches"],
        ["3269", "TCP", "Global Catalog over TLS"], ["5985", "TCP", "WinRM over HTTP"], ["5986", "TCP", "WinRM over HTTPS"]
      ]),
      p("Now imagine an internal application needs John’s work email address. How does it ask the directory for that one piece of information? That’s where LDAP comes in.")
    ])
  ],
  references: [
    { label: "Microsoft Learn · Kerberos authentication", href: "https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview" }
  ]
};
