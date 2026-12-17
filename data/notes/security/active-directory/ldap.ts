import type { SecurityNoteEntry } from "@/types/security-notes";
import { diagram, figure, h, list, p, part, table } from "../reading";

export const ldapNote: SecurityNoteEntry = {
  slug: "ldap", folderSlug: "active-directory", folderTitle: "Active Directory",
  title: "Understanding LDAP",
  summary: "Two employees are named John Smith. How does an application find the right person and read only the information it needs?",
  publishedAt: "2026-12-17", updatedAt: "2026-12-17", difficulty: "Foundations", readingTime: 8,
  tags: ["Security", "Active Directory", "LDAP", "Distinguished Name", "LDIF"],
  protocolBadge: "LDAP", ports: "389, 636", daemon: "AD DS", quickFacts: [], inspectors: {},
  diagrams: [
    diagram("ad-client", "why-ldap", "An application as an LDAP client", "An internal application requests information from AD DS on a domain controller and receives the permitted directory data."),
    diagram("ad-dit", "entries", "Directory Information Tree (DIT)", "Under company.local, the HR OU contains John and David. The IT OU contains Ahmed and Michael."),
    diagram("ad-names", "dn", "Two employees named John Smith", "The HR and IT OUs each contain a user with the common name John Smith. The OU distinguishes their full names."),
    diagram("ad-dn", "dn", "Reading a distinguished name", "Read from the named entry CN=John Smith, through OU=HR to the domain components DC=company and DC=local."),
    diagram("ad-base", "base-dn", "John’s entry and the HR subtree", "On the left only John’s entry is highlighted. On the right HR and its children John and David are highlighted."),
    diagram("ad-bind", "bind", "A bind and a search are separate operations", "The LDAP client and server exchange a bind request and response, then a search request and results."),
    diagram("ad-scope-base", "scope", "Base · HR itself", "Only the HR OU is in scope. Its children John and Payroll are outside the scope."),
    diagram("ad-scope-one", "scope", "One level · The immediate children of HR", "John and the Payroll OU are in scope. HR itself and David under Payroll are outside the scope."),
    diagram("ad-scope-sub", "scope", "Subtree · HR and all its descendants", "HR, John, Payroll and David are in scope. IT and Ahmed stay outside the scope."),
    diagram("ad-partitions", "root-dse", "Directory partitions on a domain controller", "The domain partition stores accounts and OUs, the configuration partition describes the forest, and the schema defines classes and attributes.")
  ],
  parts: [
    part("why-ldap", "01. Why Do We Need LDAP?", [
      p("Imagine that our company uses Active Directory to centrally manage hundreds of users, computers, and security groups."),
      p("Now imagine the company develops an internal application that needs employees’ usernames, email addresses, department names and security group memberships. All this information is already in Active Directory."),
      p("How can the application retrieve it? For that, we need a standard communication protocol that allows applications to interact with directory services."),
      figure("ad-client"),
      h("What is LDAP?"),
      p("LDAP (Lightweight Directory Access Protocol) is a network protocol used to communicate with directory services. It allows applications to search, retrieve, create, modify, and delete directory entries, provided they have the required permissions."),
      h("Is LDAP specific to Active Directory?"),
      p("No. Microsoft Active Directory, OpenLDAP and OpenDJ all support LDAP. The presence of an LDAP service alone tells us very little about the operating system."),
      table("ldap-ports", ["Protocol", "TCP port", "Connection"], [
        ["LDAP", "389", "A client can use StartTLS to secure the connection."],
        ["LDAPS", "636", "TLS protects the connection from the start."]
      ])
    ]),
    part("entries", "02. Entries, Attributes and Values", [
      p("Imagine that Ahmed, the company's IT administrator, wants to retrieve information about an employee named John."),
      p("Remember how we organized users under HR and IT in the first article? LDAP calls this hierarchy the Directory Information Tree (DIT)."),
      figure("ad-dit"),
      table("terminology", ["Term", "Meaning"], [
        ["LDAP server", "The server that provides access to the directory through LDAP."],
        ["LDAP client", "The application that communicates with the server."],
        ["Directory", "An organized collection of entries."],
        ["Entry", "An individual object in the directory."],
        ["Attribute", "A property that describes the entry."],
        ["Value", "The information associated with an attribute."]
      ]),
      h("John’s user account"),
      table("john", ["Attribute", "Value"], [
        ["cn", "John Smith"], ["sAMAccountName", "john"], ["mail", "john@company.local"], ["department", "HR"], ["objectClass", "user (one of the class values)"]
      ]),
      p("John’s account is the entry. The attribute `department` has the value `HR`. When an LDAP client retrieves John's entry, the LDAP server can return the requested attributes and their corresponding values, subject to access permissions.")
    ]),
    part("dn", "03. Distinguished Names", [
      p("Now imagine that our company has two employees named John Smith, one in HR and another in IT. How does the LDAP server know which John Smith Ahmed means?"),
      figure("ad-names"),
      p("A Distinguished Name uniquely identifies an entry within a directory by describing its full location in the directory hierarchy."),
      table("names", ["Employee", "Distinguished name (DN)"], [
        ["John in HR", "`CN=John Smith,OU=HR,DC=company,DC=local`"],
        ["John in IT", "`CN=John Smith,OU=IT,DC=company,DC=local`"]
      ]),
      h("How do we read a DN?"),
      p("Notice that the Distinguished Name is written from the individual entry toward the root of the directory."),
      figure("ad-dn"),
      list("CN means Common Name. Both entries have the same CN, John Smith.",
        "OU means Organizational Unit. HR and IT are different containers.",
        "DC means Domain Component here. The two DC values represent the two parts of `company.local`."),
      p("Earlier, we used DC as shorthand for a domain controller. Inside a DN, each `DC` names one part of the domain name.")
    ]),
    part("base-dn", "04. What Is a Base DN?", [
      p("Imagine that Ahmed wants to retrieve information about all employees in the HR department rather than a specific employee. Instead of referring to John's individual DN, Ahmed can use the HR organizational unit as the starting point."),
      p("The base DN is the DN of the entry where the search begins. Any entry can serve as the base, including John’s own entry."),
      figure("ad-base"),
      table("bases", ["Question", "Base DN", "Scope"], [
        ["John alone", "`CN=John Smith,OU=HR,DC=company,DC=local`", "Base"],
        ["The HR branch", "`OU=HR,DC=company,DC=local`", "Subtree"]
      ]),
      p("A DN identifies an entry. We call it the base DN when we use that entry as our starting point. The scope determines how much of the tree we include.")
    ]),
    part("bind", "05. LDAP Bind", [
      p("Imagine that Ahmed wants to retrieve the email addresses of all employees in the HR department. Before the server can decide what to return, it needs to know whose permissions apply."),
      p("The Bind operation establishes the identity under which the LDAP client communicates with the server."),
      figure("ad-bind"),
      table("bind-methods", ["Method", "Description"], [
        ["Anonymous bind", "The client has no authenticated user identity."],
        ["Simple bind", "The client commonly supplies a DN and password. Protect credentials with TLS."],
        ["SASL bind", "An authentication framework supports mechanisms such as Kerberos through GSSAPI."]
      ]),
      p("A successful bind establishes the session’s authentication state. The server still checks whether Ahmed may read each requested attribute.")
    ]),
    part("scope", "06. LDAP Search Scope", [
      p("Keep the base DN fixed at `OU=HR,DC=company,DC=local`. Now imagine David works in Payroll, a new OU inside HR. John is still directly under HR. Which entries fall within each scope?"),
      h("Base"),
      p("Only the HR entry itself is in scope. John is already one level too far down."),
      figure("ad-scope-base"),
      h("One level"),
      p("The immediate children of HR are John and the Payroll OU. David is one level deeper, so he is outside this scope."),
      figure("ad-scope-one"),
      h("Subtree"),
      p("This scope includes HR itself and every entry below it, including David in Payroll. Ahmed is still outside the search because he belongs to the IT branch."),
      figure("ad-scope-sub")
    ]),
    part("filters", "07. Filters and Requested Attributes", [
      h("Which entries should match?"),
      p("An OU can contain users, computers and security groups. A search filter specifies the conditions an entry must satisfy. An equality filter has the form `(attribute=value)`."),
      p("For example, `(department=HR)` matches entries whose department attribute is HR. Placing an account in the HR OU does not automatically set its department attribute."),
      h("Which information should come back?"),
      p("Ahmed does not necessarily need every attribute associated with each employee. He may only need their names and email addresses. The client can request `cn` and `mail`. Access permissions still apply."),
      h("Putting everything together"),
      table("request", ["Concept", "In Ahmed’s example"], [
        ["Bind", "Ahmed’s identity determines whose permissions apply."],
        ["Base DN", "The HR OU is the starting point."],
        ["Scope", "Subtree includes the Payroll branch."],
        ["Filter", "The department attribute must equal HR."],
        ["Attributes", "Return the common name and email address."]
      ])
    ]),
    part("ldif", "08. Reading LDAP Results", [
      p("One of the most common command-line LDAP clients is ldapsearch, which is part of the OpenLDAP utilities. It communicates with the directory as an LDAP client, just like the internal application we started with."),
      h("What does LDIF look like?"),
      p("LDAP search results are commonly displayed using LDIF (LDAP Data Interchange Format), a text-based format used to represent directory entries and their attributes."),
      p("Imagine Ahmed requests John’s name, email address and department. An illustrative record would look like this."),
      { type: "terminal", terminal: {
        id: "john-record", title: "John Smith · LDIF", environment: "LINUX", sourceLabel: "Illustrative example",
        lines: [
          { kind: "output", text: "dn: CN=John Smith,OU=HR,DC=company,DC=local" },
          { kind: "output", text: "cn: John Smith" },
          { kind: "output", text: "mail: john@company.local" },
          { kind: "output", text: "department: HR" }
        ]
      } },
      p("The `dn` line identifies John’s entry. Each remaining line pairs a requested attribute with its value. We can now tell which John Smith this email address belongs to.")
    ]),
    part("root-dse", "09. Root DSE and Naming Contexts", [
      p("So far, we have assumed that Ahmed already knows the directory structure and the Base DN. How does a client learn which directory partitions the server provides?"),
      h("What is the Root DSE?"),
      p("Imagine entering a company and asking the receptionist about the company's structure. The receptionist tells you where the main sections are, but does not necessarily provide information about every employee or department inside them."),
      p("The Root DSE (Directory System Agent–specific Entry) plays a similar role. This special entry has an empty DN and describes the server’s capabilities, supported authentication mechanisms and available naming contexts."),
      h("What is a naming context?"),
      p("Active Directory stores directory data in `NTDS.dit`. It divides the data logically into directory partitions, also called naming contexts (NCs)."),
      figure("ad-partitions"),
      table("contexts", ["Partition", "Example DN"], [
        ["Domain", "`DC=company,DC=local`"],
        ["Configuration", "`CN=Configuration,DC=company,DC=local`"],
        ["Schema", "`CN=Schema,CN=Configuration,DC=company,DC=local`"]
      ]),
      h("How does that help Ahmed?"),
      table("root-dse", ["Root DSE attribute", "Meaning in this example"], [
        ["namingContexts", "The DNs of the directory partitions the server holds, including those shown above."],
        ["defaultNamingContext", "The default domain partition in AD DS, here `DC=company,DC=local`."],
        ["supportedLDAPVersion", "The versions of LDAP the server supports, including version 3."]
      ]),
      p("The Root DSE describes the directory partitions. John’s email address belongs to his entry in the domain partition. That’s why the application needs both the right starting point and permission to read John’s details.")
    ])
  ],
  references: [
    { label: "RFC 4511 · LDAP searches and scope", href: "https://www.rfc-editor.org/rfc/rfc4511.html#section-4.5.1.2" },
    { label: "Microsoft Learn · RootDSE", href: "https://learn.microsoft.com/en-us/windows/win32/adschema/rootdse" }
  ]
};
