# Understanding LDAP

> Two employees are named John Smith. How does an application find the right person and read only the information it needs?

- **Author:** [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/)
- **Canonical URL:** https://eng-asl.com/notes/security/active-directory/ldap/
- **Markdown URL:** https://eng-asl.com/notes/security/active-directory/ldap.md
- **Category:** Security / Active Directory
- **Published:** 2026-12-17
- **Updated:** 2026-12-17
- **Ports:** 389, 636
- **Daemon:** AD DS
- **Tags:** Security, Active Directory, LDAP, Distinguished Name, LDIF

## 01. Why Do We Need LDAP?

Imagine that our company uses Active Directory to centrally manage hundreds of users, computers, and security groups.

Now imagine the company develops an internal application that needs employees’ usernames, email addresses, department names and security group memberships. All this information is already in Active Directory.

How can the application retrieve it? For that, we need a standard communication protocol that allows applications to interact with directory services.

#### Diagram: An application as an LDAP client

An internal application requests information from AD DS on a domain controller and receives the permitted directory data.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-client.svg

### What is LDAP?

LDAP (Lightweight Directory Access Protocol) is a network protocol used to communicate with directory services. It allows applications to search, retrieve, create, modify, and delete directory entries, provided they have the required permissions.

### Is LDAP specific to Active Directory?

No. Microsoft Active Directory, OpenLDAP and OpenDJ all support LDAP. The presence of an LDAP service alone tells us very little about the operating system.

| Protocol | TCP port | Connection |
| --- | --- | --- |
| LDAP | 389 | A client can use StartTLS to secure the connection. |
| LDAPS | 636 | TLS protects the connection from the start. |

## 02. Entries, Attributes and Values

Imagine that Ahmed, the company's IT administrator, wants to retrieve information about an employee named John.

Remember how we organized users under HR and IT in the first article? LDAP calls this hierarchy the Directory Information Tree (DIT).

#### Diagram: Directory Information Tree (DIT)

Under company.local, the HR OU contains John and David. The IT OU contains Ahmed and Michael.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-dit.svg

| Term | Meaning |
| --- | --- |
| LDAP server | The server that provides access to the directory through LDAP. |
| LDAP client | The application that communicates with the server. |
| Directory | An organized collection of entries. |
| Entry | An individual object in the directory. |
| Attribute | A property that describes the entry. |
| Value | The information associated with an attribute. |

### John’s user account

| Attribute | Value |
| --- | --- |
| cn | John Smith |
| sAMAccountName | john |
| mail | john@company.local |
| department | HR |
| objectClass | user (one of the class values) |

John’s account is the entry. The attribute `department` has the value `HR`. When an LDAP client retrieves John's entry, the LDAP server can return the requested attributes and their corresponding values, subject to access permissions.

## 03. Distinguished Names

Now imagine that our company has two employees named John Smith, one in HR and another in IT. How does the LDAP server know which John Smith Ahmed means?

#### Diagram: Two employees named John Smith

The HR and IT OUs each contain a user with the common name John Smith. The OU distinguishes their full names.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-names.svg

A Distinguished Name uniquely identifies an entry within a directory by describing its full location in the directory hierarchy.

| Employee | Distinguished name (DN) |
| --- | --- |
| John in HR | `CN=John Smith,OU=HR,DC=company,DC=local` |
| John in IT | `CN=John Smith,OU=IT,DC=company,DC=local` |

### How do we read a DN?

Notice that the Distinguished Name is written from the individual entry toward the root of the directory.

#### Diagram: Reading a distinguished name

Read from the named entry CN=John Smith, through OU=HR to the domain components DC=company and DC=local.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-dn.svg

- CN means Common Name. Both entries have the same CN, John Smith.
- OU means Organizational Unit. HR and IT are different containers.
- DC means Domain Component here. The two DC values represent the two parts of `company.local`.

Earlier, we used DC as shorthand for a domain controller. Inside a DN, each `DC` names one part of the domain name.

## 04. What Is a Base DN?

Imagine that Ahmed wants to retrieve information about all employees in the HR department rather than a specific employee. Instead of referring to John's individual DN, Ahmed can use the HR organizational unit as the starting point.

The base DN is the DN of the entry where the search begins. Any entry can serve as the base, including John’s own entry.

#### Diagram: John’s entry and the HR subtree

On the left only John’s entry is highlighted. On the right HR and its children John and David are highlighted.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-base.svg

| Question | Base DN | Scope |
| --- | --- | --- |
| John alone | `CN=John Smith,OU=HR,DC=company,DC=local` | Base |
| The HR branch | `OU=HR,DC=company,DC=local` | Subtree |

A DN identifies an entry. We call it the base DN when we use that entry as our starting point. The scope determines how much of the tree we include.

## 05. LDAP Bind

Imagine that Ahmed wants to retrieve the email addresses of all employees in the HR department. Before the server can decide what to return, it needs to know whose permissions apply.

The Bind operation establishes the identity under which the LDAP client communicates with the server.

#### Diagram: A bind and a search are separate operations

The LDAP client and server exchange a bind request and response, then a search request and results.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-bind.svg

| Method | Description |
| --- | --- |
| Anonymous bind | The client has no authenticated user identity. |
| Simple bind | The client commonly supplies a DN and password. Protect credentials with TLS. |
| SASL bind | An authentication framework supports mechanisms such as Kerberos through GSSAPI. |

A successful bind establishes the session’s authentication state. The server still checks whether Ahmed may read each requested attribute.

## 06. LDAP Search Scope

Keep the base DN fixed at `OU=HR,DC=company,DC=local`. Now imagine David works in Payroll, a new OU inside HR. John is still directly under HR. Which entries fall within each scope?

### Base

Only the HR entry itself is in scope. John is already one level too far down.

#### Diagram: Base · HR itself

Only the HR OU is in scope. Its children John and Payroll are outside the scope.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-scope-base.svg

### One level

The immediate children of HR are John and the Payroll OU. David is one level deeper, so he is outside this scope.

#### Diagram: One level · The immediate children of HR

John and the Payroll OU are in scope. HR itself and David under Payroll are outside the scope.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-scope-one.svg

### Subtree

This scope includes HR itself and every entry below it, including David in Payroll. Ahmed is still outside the search because he belongs to the IT branch.

#### Diagram: Subtree · HR and all its descendants

HR, John, Payroll and David are in scope. IT and Ahmed stay outside the scope.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-scope-sub.svg

## 07. Filters and Requested Attributes

### Which entries should match?

An OU can contain users, computers and security groups. A search filter specifies the conditions an entry must satisfy. An equality filter has the form `(attribute=value)`.

For example, `(department=HR)` matches entries whose department attribute is HR. Placing an account in the HR OU does not automatically set its department attribute.

### Which information should come back?

Ahmed does not necessarily need every attribute associated with each employee. He may only need their names and email addresses. The client can request `cn` and `mail`. Access permissions still apply.

### Putting everything together

| Concept | In Ahmed’s example |
| --- | --- |
| Bind | Ahmed’s identity determines whose permissions apply. |
| Base DN | The HR OU is the starting point. |
| Scope | Subtree includes the Payroll branch. |
| Filter | The department attribute must equal HR. |
| Attributes | Return the common name and email address. |

## 08. Reading LDAP Results

One of the most common command-line LDAP clients is ldapsearch, which is part of the OpenLDAP utilities. It communicates with the directory as an LDAP client, just like the internal application we started with.

### What does LDIF look like?

LDAP search results are commonly displayed using LDIF (LDAP Data Interchange Format), a text-based format used to represent directory entries and their attributes.

Imagine Ahmed requests John’s name, email address and department. An illustrative record would look like this.

**John Smith · LDIF** *(Illustrative example)*

```bash
dn: CN=John Smith,OU=HR,DC=company,DC=local
cn: John Smith
mail: john@company.local
department: HR
```

The `dn` line identifies John’s entry. Each remaining line pairs a requested attribute with its value. We can now tell which John Smith this email address belongs to.

## 09. Root DSE and Naming Contexts

So far, we have assumed that Ahmed already knows the directory structure and the Base DN. How does a client learn which directory partitions the server provides?

### What is the Root DSE?

Imagine entering a company and asking the receptionist about the company's structure. The receptionist tells you where the main sections are, but does not necessarily provide information about every employee or department inside them.

The Root DSE (Directory System Agent-specific Entry) plays a similar role. This special entry has an empty DN and describes the server’s capabilities, supported authentication mechanisms and available naming contexts.

### What is a naming context?

Active Directory stores directory data in `NTDS.dit`. It divides the data logically into directory partitions, also called naming contexts (NCs).

#### Diagram: Directory partitions on a domain controller

The domain partition stores accounts and OUs, the configuration partition describes the forest, and the schema defines classes and attributes.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-partitions.svg

| Partition | Example DN |
| --- | --- |
| Domain | `DC=company,DC=local` |
| Configuration | `CN=Configuration,DC=company,DC=local` |
| Schema | `CN=Schema,CN=Configuration,DC=company,DC=local` |

### How does that help Ahmed?

| Root DSE attribute | Meaning in this example |
| --- | --- |
| namingContexts | The DNs of the directory partitions the server holds, including those shown above. |
| defaultNamingContext | The default domain partition in AD DS, here `DC=company,DC=local`. |
| supportedLDAPVersion | The versions of LDAP the server supports, including version 3. |

The Root DSE describes the directory partitions. John’s email address belongs to his entry in the domain partition. That’s why the application needs both the right starting point and permission to read John’s details.

## References and Source Attribution

- Author: [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/) (https://eng-asl.com/)
- Canonical article: https://eng-asl.com/notes/security/active-directory/ldap/
- Security section index: https://eng-asl.com/notes/security/
- [RFC 4511 · LDAP searches and scope](https://www.rfc-editor.org/rfc/rfc4511.html#section-4.5.1.2)
- [Microsoft Learn · RootDSE](https://learn.microsoft.com/en-us/windows/win32/adschema/rootdse)
