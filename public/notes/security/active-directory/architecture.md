# Active Directory Architecture

> Mahmoud manages 100 computers and 50 databases and services. What changes when he gives Mohamed one domain account?

- **Author:** [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/)
- **Canonical URL:** https://eng-asl.com/notes/security/active-directory/architecture/
- **Markdown URL:** https://eng-asl.com/notes/security/active-directory/architecture.md
- **Category:** Security / Active Directory
- **Published:** 2026-12-17
- **Updated:** 2026-12-17
- **Ports:** Multiple
- **Daemon:** AD DS
- **Tags:** Security, Active Directory, AD DS, Domains, Group Policy

## 01. Why Do We Need Active Directory?

Before we dive into Active Directory, let's first understand the problem it was designed to solve.

Imagine a company with 100 computers, 50 databases and services, and multiple employees. Mohamed is an employee, and Mahmoud is the company's IT administrator.

### Without Active Directory

If each computer or service uses separate local accounts, Mahmoud must create an account for Mohamed on every computer or service he needs to access.

Mahmoud must repeat this process whenever Mohamed's permissions need to be changed or his accounts need to be removed.

#### Diagram: Without AD · Separate local accounts

Mahmoud manages a separate account for Mohamed on each of three workstations and a database.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-local.svg

### With Active Directory

Instead of managing separate local accounts across the company, Mahmoud can create a single domain account for Mohamed and centrally manage his access to domain resources.

If Mohamed leaves the company, Mahmoud can disable his domain account centrally instead of repeating the process on every computer or service.

#### Diagram: With AD · One domain account

Mahmoud manages Mohamed’s domain account on a domain controller. Domain clients and integrated services use the same identity.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-central.svg

## 02. What Is Active Directory?

Active Directory (AD) is a Microsoft directory service that allows centralized management of users, computers, groups, security policies, and access to network resources.

Active Directory represents users, computers, groups and other directory resources as objects. Each object has a set of attributes that describe it.

| Object | Example attributes |
| --- | --- |
| User | Username, email address, password-related information |
| Computer | Computer name, operating system |
| Group | Group name, members |

Why do we call them objects? A user account is a directory entry with attributes. The files that Mohamed can open are separate resources.

## 03. AD, AD DS and DC

| Term | Meaning |
| --- | --- |
| AD | Active Directory is the general name for Microsoft’s directory technology. |
| AD DS | Active Directory Domain Services manages identities and resources within a domain. |
| DC | A domain controller is a server running AD DS. |

In practice, when someone says Active Directory, they usually mean AD DS.

## 04. Active Directory Architecture

### Clients, resources and the domain controller

Imagine our company has two main components.

- Clients are the computers employees use. Once they join the domain, we call them domain-joined clients.
- Resources include shared files, printers, databases and applications.

Where does Mahmoud manage the accounts that employees use to sign in? The domain controller runs AD DS and handles authentication for the domain.

#### Diagram: Domain clients and shared resources

A domain controller runs AD DS. Employees sign in on domain clients and use shared files, databases and printers with the appropriate permissions.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-network.svg

### Organizational units and security groups

Now imagine hundreds of employees working across HR, IT and Finance. How would Mahmoud manage all those accounts if he kept them in one place?

We use Organizational Units (OUs) to organize users and computers, apply department-specific policies, and delegate administrative tasks.

#### Diagram: Organizational units in company.local

The HR, IT and Finance OUs each contain an employee account and a computer account.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-departments.svg

If a new employee joins HR, does placing their account in the HR OU give them access to the department’s shared folder?

No. Mahmoud grants the HR security group access to the folder. If a new employee joins the HR department, we simply add their account to the appropriate security group instead of assigning all the permissions individually.

- OUs determine how we organize and manage objects.
- Security groups let us assign permissions to members as a group.

### What is a domain?

A domain brings users, computers, organizational units and groups together in a shared directory. They use the same system for authentication and administration.

#### Diagram: One domain, three departments

Within company.local, the domain controller serves the HR, IT and Finance departments. Each has user and computer accounts and a security group for resource access.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-domain.svg

## 05. Domains, Trees and Forests

So far, we have discussed a company operating within a single domain. Imagine that our company expands and opens several branches in Egypt, Europe, and the United States.

Instead of managing all branches within a single domain, the company may choose to create separate domains while keeping them connected within a common Active Directory environment.

#### Diagram: Two trees in one forest

The company.com tree contains eg.company.com and eu.company.com. The subsidiary.com tree uses a separate DNS namespace in the same forest.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-forest.svg

### How do we read this structure?

| Level | In our example |
| --- | --- |
| Forest | The entire group of companies. Its domains share a schema and configuration. |
| Tree | A set of domains in a continuous DNS namespace, such as company.com and its child domains. |
| Root domain | The first domain in a tree. Here, company.com is also the forest root. |
| Child domain | A domain under a parent domain, such as eg.company.com. |
| OU | A department within a domain, such as HR, IT or Finance. |
| Objects | Employee accounts, computers and groups within those OUs. |

### Does every branch need a domain?

No. A company can have 50 branches within a single domain, with each branch represented by a separate OU.

#### Diagram: Two branches in one domain

Cairo and Alexandria each have an OU with separate containers for users and computers under company.com.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-branches.svg

### Trust relationships

Imagine that Mohamed has a domain account in the Egyptian branch but needs to access a file server located in the European branch.

A trust allows one domain to accept identities authenticated by another. Mohamed still needs permission to open the file. The trust alone gives him no access to it.

## 06. Domain Controllers and Replication

Imagine that our company has only one domain controller, and that server becomes unavailable. To improve reliability and availability, we can deploy multiple domain controllers within the same domain.

#### Diagram: Two writable domain controllers in company.com

DC01 and DC02 each hold a copy of the domain data and replicate changes in both directions.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-replication.svg

Each writable domain controller maintains a copy of its domain’s directory data. Active Directory replication synchronizes changes between controllers. If one becomes unavailable, another can still handle sign-ins.

## 07. Group Policy Objects

Imagine that Mahmoud wants to apply the same security settings to all computers in the HR department. Instead of configuring each computer individually, Mahmoud can create a Group Policy Object (GPO) and link it to the HR OU.

A Group Policy Object is a collection of configuration and security settings that can be centrally applied to users and computers.

Examples include desktop settings, firewall configurations and software restrictions. Password policies for domain accounts require the appropriate domain-level configuration.

In short, OUs organize objects, GPOs configure settings, and security groups help manage access.

## 08. The Active Directory Database

The `NTDS.dit` file is the database used by Active Directory Domain Services to store directory objects and their attributes.

| Stored data | Examples |
| --- | --- |
| Users | User accounts |
| Computers | Computer accounts |
| Groups | Security groups and memberships |
| Organizational units | IT, HR, Finance |
| Credential information | Protected password hashes and related data |
| Object attributes | Names, identifiers and other properties |

We now know where Mohamed’s account lives. When he opens a shared folder, how does the file server know who he is and what he can access?

## References and Source Attribution

- Author: [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/) (https://eng-asl.com/)
- Canonical article: https://eng-asl.com/notes/security/active-directory/architecture/
- Security section index: https://eng-asl.com/notes/security/
- [Microsoft Learn · The Active Directory logical model](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/understanding-the-active-directory-logical-model)
