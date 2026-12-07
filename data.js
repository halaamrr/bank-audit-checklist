/* Checklist content exported from Bank_Cybersecurity_Audit_Checklist_4.xlsx. Action items reworded as client responsibilities. */
window.AUDIT_DATA = {
 "items": [
  {
   "id": 1,
   "section": "Governance, Policy & Awareness",
   "tldr": "A written security policy exists and everyone who needs it has it.",
   "standards": [
    "PCI DSS v4.0.1 Req. 12.1.1",
    "NIST CSF 2.0 GV.PO-01"
   ],
   "question": "Does the bank have an overall information security policy that is established, published, maintained, and shared with all relevant staff, vendors, and business partners?",
   "simple": "Does the bank have one official, written set of security rules that has been approved, is kept up to date, and has been given to everyone who must follow it, including outside companies?",
   "terms": [
    "Information security policy",
    "Third party / vendor"
   ],
   "actions": [
    "Maintain an approved information security policy with a named owner and approval date.",
    "Publish the policy where all staff can easily find it (e.g., intranet).",
    "Share the policy with relevant vendors and business partners and keep proof of distribution.",
    "Define and follow a process for keeping the policy up to date."
   ],
   "risk": "Medium",
   "urgency": "Within 1–3 months",
   "justification": "Without one agreed policy, each team sets its own rules, leaving gaps and making it impossible to hold anyone to a standard.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 12.1.1 (p. 291): \"An overall information security policy is: • Established. • Published. • Maintained. • Disseminated to all relevant personnel, as well as to relevant vendors and business partners.\"\n\nNIST CSF 2.0 (NIST CSWP 29), GV.PO-01 (p. 17): \"Policy for managing cybersecurity risks is established based on organizational context, cybersecurity strategy, and priorities and is communicated and enforced\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 12.1.1",
     "page": "291",
     "quote": "An overall information security policy is: • Established. • Published. • Maintained. • Disseminated to all relevant personnel, as well as to relevant vendors and business partners.",
     "raw": "PCI DSS v4.0.1, Requirement 12.1.1 (p. 291): \"An overall information security policy is: • Established. • Published. • Maintained. • Disseminated to all relevant personnel, as well as to relevant vendors and business partners.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "GV.PO-01",
     "page": "17",
     "quote": "Policy for managing cybersecurity risks is established based on organizational context, cybersecurity strategy, and priorities and is communicated and enforced",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), GV.PO-01 (p. 17): \"Policy for managing cybersecurity risks is established based on organizational context, cybersecurity strategy, and priorities and is communicated and enforced\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "توجد سياسة أمنية مكتوبة، وهي متاحة لكل من يحتاج إليها.",
    "question": "هل لدى البنك سياسة شاملة لأمن المعلومات تم وضعها ونشرها وتحديثها ومشاركتها مع جميع الموظفين والموردين وشركاء العمل المعنيين؟",
    "simple": "هل لدى البنك مجموعة رسمية ومكتوبة من قواعد الأمن، معتمدة ومحدَّثة، وتم توزيعها على كل من يجب عليه الالتزام بها، بما في ذلك الشركات الخارجية؟",
    "actions": [
     "الاحتفاظ بسياسة معتمدة لأمن المعلومات مع تحديد المسؤول عنها وتاريخ اعتمادها.",
     "نشر السياسة في مكان يسهل على جميع الموظفين الوصول إليه (مثل الشبكة الداخلية).",
     "مشاركة السياسة مع الموردين وشركاء العمل المعنيين والاحتفاظ بما يثبت توزيعها.",
     "تحديد إجراء لتحديث السياسة باستمرار والالتزام به."
    ],
    "justification": "بدون سياسة واحدة متفق عليها، يضع كل فريق قواعده الخاصة، مما يترك ثغرات ويجعل من المستحيل محاسبة أي شخص وفق معيار واضح."
   }
  },
  {
   "id": 2,
   "section": "Governance, Policy & Awareness",
   "tldr": "Security roles and responsibilities are defined and acknowledged by staff.",
   "standards": [
    "PCI DSS v4.0.1 Req. 12.1.3",
    "NIST CSF 2.0 GV.RR-02"
   ],
   "question": "Does the security policy clearly define security roles and responsibilities for all personnel, and have staff acknowledged them?",
   "simple": "Is it written down who is responsible for which security tasks, and has every employee confirmed they have read and understood their part?",
   "terms": [
    "Roles and responsibilities",
    "Acknowledgment"
   ],
   "actions": [
    "Define security roles and responsibilities in the policy (CISO, IT, staff, etc.).",
    "Require all employees to sign or electronically record acknowledgment of their responsibilities.",
    "Formally assign the authority to approve security exceptions."
   ],
   "risk": "Medium",
   "urgency": "Within 1–3 months",
   "justification": "When nobody owns a security task it is not done; clear ownership is also needed for accountability after an incident.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 12.1.3 (p. 293): \"The security policy clearly defines information security roles and responsibilities for all personnel, and all personnel are aware of and acknowledge their information security responsibilities.\"\n\nNIST CSF 2.0 (NIST CSWP 29), GV.RR-02 (p. 17): \"Roles, responsibilities, and authorities related to cybersecurity risk management are established, communicated, understood, and enforced\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 12.1.3",
     "page": "293",
     "quote": "The security policy clearly defines information security roles and responsibilities for all personnel, and all personnel are aware of and acknowledge their information security responsibilities.",
     "raw": "PCI DSS v4.0.1, Requirement 12.1.3 (p. 293): \"The security policy clearly defines information security roles and responsibilities for all personnel, and all personnel are aware of and acknowledge their information security responsibilities.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "GV.RR-02",
     "page": "17",
     "quote": "Roles, responsibilities, and authorities related to cybersecurity risk management are established, communicated, understood, and enforced",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), GV.RR-02 (p. 17): \"Roles, responsibilities, and authorities related to cybersecurity risk management are established, communicated, understood, and enforced\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "الأدوار والمسؤوليات الأمنية محددة، وقد أقرّ بها الموظفون.",
    "question": "هل تحدد السياسة الأمنية بوضوح الأدوار والمسؤوليات الأمنية لجميع الموظفين، وهل أقرّ الموظفون بها؟",
    "simple": "هل هناك توثيق مكتوب يحدد المسؤول عن كل مهمة أمنية، وهل أكد كل موظف أنه قرأ دوره وفهمه؟",
    "actions": [
     "تحديد الأدوار والمسؤوليات الأمنية في السياسة (مسؤول أمن المعلومات، تقنية المعلومات، الموظفين، إلخ).",
     "إلزام جميع الموظفين بالإقرار بمسؤولياتهم بالتوقيع أو التسجيل الإلكتروني.",
     "إسناد صلاحية الموافقة على الاستثناءات الأمنية بشكل رسمي."
    ],
    "justification": "عندما لا يتولى أحد مسؤولية مهمة أمنية فإنها لا تُنجَز؛ كما أن وضوح المسؤولية ضروري للمساءلة بعد وقوع أي حادث."
   }
  },
  {
   "id": 3,
   "section": "Governance, Policy & Awareness",
   "tldr": "Risk analyses are documented when PCI DSS asks for them.",
   "standards": [
    "PCI DSS v4.0.1 Req. 12.3.1",
    "NIST CSF 2.0 GV.RM-01"
   ],
   "question": "Where PCI DSS lets the bank choose how often to perform an activity, is a targeted risk analysis documented that identifies the assets, threats, and likelihood/impact factors?",
   "simple": "For security tasks where the rules let the bank choose how often to do them, has the bank written down a reasoned study of the risks to justify its choice?",
   "terms": [
    "PCI DSS",
    "Targeted risk analysis",
    "Likelihood / impact"
   ],
   "actions": [
    "Identify every PCI DSS requirement where the bank sets its own frequency.",
    "Perform and document a targeted risk analysis for each of these requirements.",
    "Include assets, threats, contributing factors and the resulting decision in each analysis.",
    "Have management review and approve the analyses."
   ],
   "risk": "Medium",
   "urgency": "Within 1–3 months",
   "justification": "Choosing frequencies without a documented analysis means security decisions are guesses that cannot be defended to auditors or regulators.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 12.3.1 (p. 296): \"For each PCI DSS requirement that specifies completion of a targeted risk analysis, the analysis is documented and includes: • Identification of the assets being protected. • Identification of the threat(s) that the requirement is protecting against. • Identification of factors that contribute to the likelihood and/or impact of a threat being realized. • Resulting analysis that determines, and includes justification for, how the frequency or processes defined by the entity to meet the requirement minimize the likelihood and/or impact of the threat being realized. • Review of each targeted risk analysis at least once every 12 months to determine whether the results are still valid or if an updated risk analysis is needed. • Performance of updated risk analyses when needed, as determined by the annual review.\"\n\nNIST CSF 2.0 (NIST CSWP 29), GV.RM-01 (p. 16): \"Risk management objectives are established and agreed to by organizational stakeholders\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 12.3.1",
     "page": "296",
     "quote": "For each PCI DSS requirement that specifies completion of a targeted risk analysis, the analysis is documented and includes: • Identification of the assets being protected. • Identification of the threat(s) that the requirement is protecting against. • Identification of factors that contribute to the likelihood and/or impact of a threat being realized. • Resulting analysis that determines, and includes justification for, how the frequency or processes defined by the entity to meet the requirement minimize the likelihood and/or impact of the threat being realized. • Review of each targeted risk analysis at least once every 12 months to determine whether the results are still valid or if an updated risk analysis is needed. • Performance of updated risk analyses when needed, as determined by the annual review.",
     "raw": "PCI DSS v4.0.1, Requirement 12.3.1 (p. 296): \"For each PCI DSS requirement that specifies completion of a targeted risk analysis, the analysis is documented and includes: • Identification of the assets being protected. • Identification of the threat(s) that the requirement is protecting against. • Identification of factors that contribute to the likelihood and/or impact of a threat being realized. • Resulting analysis that determines, and includes justification for, how the frequency or processes defined by the entity to meet the requirement minimize the likelihood and/or impact of the threat being realized. • Review of each targeted risk analysis at least once every 12 months to determine whether the results are still valid or if an updated risk analysis is needed. • Performance of updated risk analyses when needed, as determined by the annual review.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "GV.RM-01",
     "page": "16",
     "quote": "Risk management objectives are established and agreed to by organizational stakeholders",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), GV.RM-01 (p. 16): \"Risk management objectives are established and agreed to by organizational stakeholders\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "تحليلات المخاطر موثقة عندما يتطلبها معيار PCI DSS.",
    "question": "في الحالات التي يسمح فيها معيار PCI DSS للبنك باختيار عدد مرات تنفيذ نشاط ما، هل يوجد تحليل مخاطر موجَّه وموثَّق يحدد الأصول والتهديدات وعوامل الاحتمالية والأثر؟",
    "simple": "بالنسبة للمهام الأمنية التي تسمح القواعد للبنك باختيار عدد مرات تنفيذها، هل قام البنك بتوثيق دراسة مدروسة للمخاطر تبرر اختياره؟",
    "actions": [
     "تحديد كل متطلب في PCI DSS يحدد البنك وتيرة تنفيذه بنفسه.",
     "إجراء وتوثيق تحليل مخاطر موجّه لكل من هذه المتطلبات.",
     "تضمين الأصول والتهديدات والعوامل المساهمة والقرار الناتج في كل تحليل.",
     "مراجعة الإدارة للتحليلات واعتمادها."
    ],
    "justification": "اختيار عدد مرات التنفيذ دون تحليل موثق يعني أن القرارات الأمنية مجرد تخمينات لا يمكن الدفاع عنها أمام المدققين أو الجهات الرقابية."
   }
  },
  {
   "id": 4,
   "section": "Governance, Policy & Awareness",
   "tldr": "Staff are trained on threats and protected against phishing.",
   "standards": [
    "PCI DSS v4.0.1 Req. 12.6.1",
    "PCI DSS v4.0.1 Req. 12.6.3.1",
    "PCI DSS v4.0.1 Req. 5.4.1",
    "NIST CSF 2.0 PR.AT-01"
   ],
   "question": "Is there a formal security awareness program covering phishing and social engineering, and are automated mechanisms in place to detect and protect staff against phishing?",
   "simple": "Are employees regularly trained to spot fake emails and scam tricks, and does the bank have tools that automatically catch fake emails before staff see them?",
   "terms": [
    "Security awareness program",
    "Phishing",
    "Social engineering",
    "Automated mechanism"
   ],
   "actions": [
    "Implement a security awareness program with up-to-date training materials.",
    "Include phishing and social engineering topics in the training.",
    "Ensure all staff complete the training and keep completion records.",
    "Deploy email security controls (filtering, link scanning, SPF/DKIM/DMARC).",
    "Enhancement: Run phishing simulation exercises and act on the results."
   ],
   "risk": "High",
   "urgency": "Within 1–2 weeks",
   "justification": "Bank employees are prime phishing targets; one click can give attackers a foothold into payment systems.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 12.6.1 (p. 309): \"A formal security awareness program is implemented to make all personnel aware of the entity’s information security policy and procedures, and their role in protecting the cardholder data.\"\n\nPCI DSS v4.0.1, Requirement 12.6.3.1 (p. 312): \"Security awareness training includes awareness of threats and vulnerabilities that could impact the security of cardholder data and/or sensitive authentication data, including but not limited to: • Phishing and related attacks. • Social engineering.\"\n\nPCI DSS v4.0.1, Requirement 5.4.1 (p. 132): \"Processes and automated mechanisms are in place to detect and protect personnel against phishing attacks.\"\n\nNIST CSF 2.0 (NIST CSWP 29), PR.AT-01 (p. 20): \"Personnel are provided with awareness and training so that they possess the knowledge and skills to perform general tasks with cybersecurity risks in mind\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 12.6.1",
     "page": "309",
     "quote": "A formal security awareness program is implemented to make all personnel aware of the entity’s information security policy and procedures, and their role in protecting the cardholder data.",
     "raw": "PCI DSS v4.0.1, Requirement 12.6.1 (p. 309): \"A formal security awareness program is implemented to make all personnel aware of the entity’s information security policy and procedures, and their role in protecting the cardholder data.\""
    },
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 12.6.3.1",
     "page": "312",
     "quote": "Security awareness training includes awareness of threats and vulnerabilities that could impact the security of cardholder data and/or sensitive authentication data, including but not limited to: • Phishing and related attacks. • Social engineering.",
     "raw": "PCI DSS v4.0.1, Requirement 12.6.3.1 (p. 312): \"Security awareness training includes awareness of threats and vulnerabilities that could impact the security of cardholder data and/or sensitive authentication data, including but not limited to: • Phishing and related attacks. • Social engineering.\""
    },
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 5.4.1",
     "page": "132",
     "quote": "Processes and automated mechanisms are in place to detect and protect personnel against phishing attacks.",
     "raw": "PCI DSS v4.0.1, Requirement 5.4.1 (p. 132): \"Processes and automated mechanisms are in place to detect and protect personnel against phishing attacks.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.AT-01",
     "page": "20",
     "quote": "Personnel are provided with awareness and training so that they possess the knowledge and skills to perform general tasks with cybersecurity risks in mind",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.AT-01 (p. 20): \"Personnel are provided with awareness and training so that they possess the knowledge and skills to perform general tasks with cybersecurity risks in mind\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "الموظفون مدرَّبون على التهديدات ومحميون من التصيد الاحتيالي.",
    "question": "هل يوجد برنامج رسمي للتوعية الأمنية يغطي التصيد الاحتيالي والهندسة الاجتماعية، وهل توجد آليات آلية لاكتشاف التصيد الاحتيالي وحماية الموظفين منه؟",
    "simple": "هل يتم تدريب الموظفين بانتظام على اكتشاف الرسائل المزيفة وحيل الاحتيال، وهل لدى البنك أدوات تلتقط الرسائل المزيفة تلقائياً قبل أن تصل إلى الموظفين؟",
    "actions": [
     "تطبيق برنامج للتوعية الأمنية بمواد تدريبية محدّثة.",
     "تضمين موضوعي التصيد والهندسة الاجتماعية في التدريب.",
     "ضمان إكمال جميع الموظفين للتدريب والاحتفاظ بسجلات الإكمال.",
     "تطبيق ضوابط أمن البريد الإلكتروني (التصفية، فحص الروابط، SPF/DKIM/DMARC).",
     "تحسين: تنفيذ تمارين محاكاة التصيد والتصرف بناءً على نتائجها."
    ],
    "justification": "موظفو البنوك أهداف رئيسية للتصيد الاحتيالي؛ ونقرة واحدة قد تمنح المهاجمين موطئ قدم داخل أنظمة الدفع."
   }
  },
  {
   "id": 5,
   "section": "Access Control & Identity Management",
   "tldr": "Access is granted on least privilege, based on job role.",
   "standards": [
    "PCI DSS v4.0.1 Req. 7.2.1",
    "PCI DSS v4.0.1 Req. 7.2.2",
    "NIST CSF 2.0 PR.AA-05"
   ],
   "question": "Is there a defined access control model that grants users only the least privileges needed for their job role?",
   "simple": "Does each employee get access only to the systems and data they really need for their job, and nothing more?",
   "terms": [
    "Access control model",
    "Least privilege",
    "Privileges"
   ],
   "actions": [
    "Document an access control model with clear role definitions.",
    "Limit each user's permissions to what their job role requires.",
    "Restrict privileged (admin) access to those who need it.",
    "Implement an approval workflow for granting access."
   ],
   "risk": "High",
   "urgency": "Within 1–2 weeks",
   "justification": "Excess privileges let a compromised account or a malicious insider reach card data and core systems far beyond what the job requires.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 7.2.1 (p. 164): \"An access control model is defined and includes granting access as follows: • Appropriate access depending on the entity’s business and access needs. • Access to system components and data resources that is based on users’ job classification and functions. • The least privileges required (for example, user, administrator) to perform a job function.\"\n\nPCI DSS v4.0.1, Requirement 7.2.2 (p. 166): \"Access is assigned to users, including privileged users, based on: • Job classification and function. • Least privileges necessary to perform job responsibilities.\"\n\nNIST CSF 2.0 (NIST CSWP 29), PR.AA-05 (p. 20): \"Access permissions, entitlements, and authorizations are defined in a policy, managed, enforced, and reviewed, and incorporate the principles of least privilege and separation of duties\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 7.2.1",
     "page": "164",
     "quote": "An access control model is defined and includes granting access as follows: • Appropriate access depending on the entity’s business and access needs. • Access to system components and data resources that is based on users’ job classification and functions. • The least privileges required (for example, user, administrator) to perform a job function.",
     "raw": "PCI DSS v4.0.1, Requirement 7.2.1 (p. 164): \"An access control model is defined and includes granting access as follows: • Appropriate access depending on the entity’s business and access needs. • Access to system components and data resources that is based on users’ job classification and functions. • The least privileges required (for example, user, administrator) to perform a job function.\""
    },
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 7.2.2",
     "page": "166",
     "quote": "Access is assigned to users, including privileged users, based on: • Job classification and function. • Least privileges necessary to perform job responsibilities.",
     "raw": "PCI DSS v4.0.1, Requirement 7.2.2 (p. 166): \"Access is assigned to users, including privileged users, based on: • Job classification and function. • Least privileges necessary to perform job responsibilities.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.AA-05",
     "page": "20",
     "quote": "Access permissions, entitlements, and authorizations are defined in a policy, managed, enforced, and reviewed, and incorporate the principles of least privilege and separation of duties",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.AA-05 (p. 20): \"Access permissions, entitlements, and authorizations are defined in a policy, managed, enforced, and reviewed, and incorporate the principles of least privilege and separation of duties\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "تُمنح الصلاحيات وفق مبدأ الحد الأدنى من الصلاحيات وبحسب الدور الوظيفي.",
    "question": "هل يوجد نموذج محدد للتحكم في الوصول يمنح المستخدمين الحد الأدنى فقط من الصلاحيات اللازمة لدورهم الوظيفي؟",
    "simple": "هل يحصل كل موظف على صلاحية الوصول إلى الأنظمة والبيانات التي يحتاجها فعلاً لعمله فقط، ولا شيء أكثر من ذلك؟",
    "actions": [
     "توثيق نموذج للتحكم في الوصول بتعريفات واضحة للأدوار.",
     "قصر صلاحيات كل مستخدم على ما يتطلبه دوره الوظيفي.",
     "قصر الوصول المميز (الإداري) على من يحتاج إليه.",
     "تطبيق مسار موافقات لمنح صلاحيات الوصول."
    ],
    "justification": "الصلاحيات الزائدة تسمح لحساب مخترَق أو لموظف سيئ النية بالوصول إلى بيانات البطاقات والأنظمة الأساسية بما يتجاوز متطلبات العمل بكثير."
   }
  },
  {
   "id": 6,
   "section": "Access Control & Identity Management",
   "tldr": "User access is reviewed at least every six months.",
   "standards": [
    "PCI DSS v4.0.1 Req. 7.2.4",
    "NIST CSF 2.0 PR.AA-05"
   ],
   "question": "Are all user accounts and access privileges, including third-party/vendor accounts, reviewed at least once every six months, with management acknowledgment?",
   "simple": "At least twice a year, does a manager check everyone's accounts (including outside vendors) and confirm that each person still needs the access they have?",
   "terms": [
    "User account",
    "Privileges",
    "Third party / vendor"
   ],
   "actions": [
    "Review all user access at least once every six months and record the results.",
    "Include vendor and third-party accounts in every review.",
    "Remove any inappropriate access found during the review.",
    "Obtain management sign-off on each review."
   ],
   "risk": "Medium",
   "urgency": "Within 1–3 months",
   "justification": "Access piles up as staff change roles; regular reviews catch accounts that no longer match the job.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 7.2.4 (p. 168): \"All user accounts and related access privileges, including third-party/vendor accounts, are reviewed as follows: • At least once every six months. • To ensure user accounts and access remain appropriate based on job function. • Any inappropriate access is addressed. • Management acknowledges that access remains appropriate.\"\n\nNIST CSF 2.0 (NIST CSWP 29), PR.AA-05 (p. 20): \"Access permissions, entitlements, and authorizations are defined in a policy, managed, enforced, and reviewed, and incorporate the principles of least privilege and separation of duties\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 7.2.4",
     "page": "168",
     "quote": "All user accounts and related access privileges, including third-party/vendor accounts, are reviewed as follows: • At least once every six months. • To ensure user accounts and access remain appropriate based on job function. • Any inappropriate access is addressed. • Management acknowledges that access remains appropriate.",
     "raw": "PCI DSS v4.0.1, Requirement 7.2.4 (p. 168): \"All user accounts and related access privileges, including third-party/vendor accounts, are reviewed as follows: • At least once every six months. • To ensure user accounts and access remain appropriate based on job function. • Any inappropriate access is addressed. • Management acknowledges that access remains appropriate.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.AA-05",
     "page": "20",
     "quote": "Access permissions, entitlements, and authorizations are defined in a policy, managed, enforced, and reviewed, and incorporate the principles of least privilege and separation of duties",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.AA-05 (p. 20): \"Access permissions, entitlements, and authorizations are defined in a policy, managed, enforced, and reviewed, and incorporate the principles of least privilege and separation of duties\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "تتم مراجعة صلاحيات المستخدمين مرة كل ستة أشهر على الأقل.",
    "question": "هل تتم مراجعة جميع حسابات المستخدمين وصلاحيات الوصول، بما فيها حسابات الأطراف الخارجية والموردين، مرة كل ستة أشهر على الأقل مع إقرار من الإدارة؟",
    "simple": "مرتين في السنة على الأقل، هل يراجع أحد المديرين حسابات الجميع (بمن فيهم الموردون الخارجيون) ويتأكد أن كل شخص ما زال يحتاج الصلاحيات الممنوحة له؟",
    "actions": [
     "مراجعة جميع صلاحيات المستخدمين مرة كل ستة أشهر على الأقل وتوثيق النتائج.",
     "تضمين حسابات الموردين والأطراف الثالثة في كل مراجعة.",
     "إزالة أي صلاحيات غير مناسبة تكشفها المراجعة.",
     "الحصول على اعتماد الإدارة لكل مراجعة."
    ],
    "justification": "تتراكم الصلاحيات مع تنقل الموظفين بين الأدوار؛ والمراجعات المنتظمة تكشف الحسابات التي لم تعد تتناسب مع الوظيفة."
   }
  },
  {
   "id": 7,
   "section": "Access Control & Identity Management",
   "tldr": "Every user has a unique ID.",
   "standards": [
    "PCI DSS v4.0.1 Req. 8.2.1",
    "NIST CSF 2.0 PR.AA-01"
   ],
   "question": "Is every user assigned a unique ID before they can access system components or cardholder data?",
   "simple": "Does every person get their own personal login, so that every action can be traced back to one specific person?",
   "terms": [
    "Unique ID",
    "System components",
    "Cardholder data"
   ],
   "actions": [
    "Assign a unique ID to every user on key systems (core banking, card systems, servers).",
    "Remove or reassign duplicate and unnamed accounts.",
    "Build unique ID creation into the onboarding process for every person."
   ],
   "risk": "High",
   "urgency": "Within 1–2 weeks",
   "justification": "Without unique IDs, actions cannot be traced to a person, so fraud or misuse cannot be investigated.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 8.2.1 (p. 178): \"All users are assigned a unique ID before access to system components or cardholder data is allowed.\"\n\nNIST CSF 2.0 (NIST CSWP 29), PR.AA-01 (p. 19): \"Identities and credentials for authorized users, services, and hardware are managed by the organization\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 8.2.1",
     "page": "178",
     "quote": "All users are assigned a unique ID before access to system components or cardholder data is allowed.",
     "raw": "PCI DSS v4.0.1, Requirement 8.2.1 (p. 178): \"All users are assigned a unique ID before access to system components or cardholder data is allowed.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.AA-01",
     "page": "19",
     "quote": "Identities and credentials for authorized users, services, and hardware are managed by the organization",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.AA-01 (p. 19): \"Identities and credentials for authorized users, services, and hardware are managed by the organization\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "لكل مستخدم معرِّف فريد.",
    "question": "هل يُخصَّص لكل مستخدم معرِّف فريد قبل أن يتمكن من الوصول إلى مكونات النظام أو بيانات حاملي البطاقات؟",
    "simple": "هل يحصل كل شخص على اسم دخول شخصي خاص به، بحيث يمكن تتبع كل إجراء وصولاً إلى شخص محدد؟",
    "actions": [
     "تخصيص معرّف فريد لكل مستخدم في الأنظمة الرئيسية (النظام المصرفي الأساسي، أنظمة البطاقات، الخوادم).",
     "إزالة الحسابات المكررة وغير المسماة أو إعادة تخصيصها.",
     "جعل إنشاء معرّف فريد لكل شخص جزءًا من إجراءات التعيين."
    ],
    "justification": "بدون معرِّفات فريدة لا يمكن ربط الإجراءات بشخص بعينه، وبالتالي لا يمكن التحقيق في الاحتيال أو سوء الاستخدام."
   }
  },
  {
   "id": 8,
   "section": "Access Control & Identity Management",
   "tldr": "Shared or generic accounts are only used by exception and controlled.",
   "standards": [
    "PCI DSS v4.0.1 Req. 8.2.2"
   ],
   "question": "Are group, shared, or generic IDs only used when necessary on an exception basis, limited in time, justified, approved, and traceable to an individual?",
   "simple": "Are shared logins (one username used by several people) avoided, and when they are truly needed, are they temporary, approved and still traceable to the person actually using them?",
   "terms": [
    "Shared / generic ID",
    "Traceable"
   ],
   "actions": [
    "Identify all shared and generic accounts on in-scope systems and disable those not needed.",
    "Document a business justification and management approval for each remaining shared account.",
    "Verify each person's individual identity before they use a shared account.",
    "Ensure every action under a shared account can be traced to an individual."
   ],
   "risk": "Medium",
   "urgency": "Within 1–2 weeks",
   "justification": "Shared accounts hide who did what, which defeats accountability and makes them attractive to attackers.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 8.2.2 (p. 179): \"Group, shared, or generic IDs, or other shared authentication credentials are only used when necessary on an exception basis, and are managed as follows: • ID use is prevented unless needed for an exceptional circumstance. • Use is limited to the time needed for the exceptional circumstance. • Business justification for use is documented. • Use is explicitly approved by management. • Individual user identity is confirmed before access to an account is granted. • Every action taken is attributable to an individual user.\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 8.2.2",
     "page": "179",
     "quote": "Group, shared, or generic IDs, or other shared authentication credentials are only used when necessary on an exception basis, and are managed as follows: • ID use is prevented unless needed for an exceptional circumstance. • Use is limited to the time needed for the exceptional circumstance. • Business justification for use is documented. • Use is explicitly approved by management. • Individual user identity is confirmed before access to an account is granted. • Every action taken is attributable to an individual user.",
     "raw": "PCI DSS v4.0.1, Requirement 8.2.2 (p. 179): \"Group, shared, or generic IDs, or other shared authentication credentials are only used when necessary on an exception basis, and are managed as follows: • ID use is prevented unless needed for an exceptional circumstance. • Use is limited to the time needed for the exceptional circumstance. • Business justification for use is documented. • Use is explicitly approved by management. • Individual user identity is confirmed before access to an account is granted. • Every action taken is attributable to an individual user.\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "الحسابات المشتركة أو العامة لا تُستخدم إلا كاستثناء وتخضع للرقابة.",
    "question": "هل تُستخدم المعرِّفات الجماعية أو المشتركة أو العامة فقط عند الضرورة وعلى سبيل الاستثناء، ولمدة محدودة، مع وجود مبرر واعتماد وإمكانية تتبعها إلى فرد بعينه؟",
    "simple": "هل يتم تجنب أسماء الدخول المشتركة (اسم مستخدم واحد يستخدمه عدة أشخاص)، وعند الحاجة الفعلية إليها، هل تكون مؤقتة ومعتمدة ويمكن تتبعها إلى الشخص الذي يستخدمها فعلاً؟",
    "actions": [
     "حصر جميع الحسابات المشتركة والعامة في الأنظمة داخل النطاق وتعطيل غير الضروري منها.",
     "توثيق مبرر العمل وموافقة الإدارة لكل حساب مشترك متبقٍّ.",
     "التحقق من هوية كل شخص قبل استخدامه للحساب المشترك.",
     "ضمان إمكانية تتبع كل إجراء يتم عبر الحساب المشترك إلى شخص محدد."
    ],
    "justification": "الحسابات المشتركة تُخفي هوية من قام بكل إجراء، مما يُفشل المساءلة ويجعلها مغرية للمهاجمين."
   }
  },
  {
   "id": 9,
   "section": "Access Control & Identity Management",
   "tldr": "Leavers lose access immediately; inactive accounts are disabled within 90 days.",
   "standards": [
    "PCI DSS v4.0.1 Req. 8.2.5",
    "PCI DSS v4.0.1 Req. 8.2.6",
    "NIST CSF 2.0 PR.AA-01"
   ],
   "question": "Is access for terminated users revoked immediately, and are inactive accounts removed or disabled within 90 days?",
   "simple": "When someone leaves the bank, is their access switched off right away, and are accounts nobody has used for 90 days disabled?",
   "terms": [
    "Revoke access",
    "Inactive account"
   ],
   "actions": [
    "Disable leavers' accounts immediately when their employment or contract ends.",
    "Disable or remove accounts that have been inactive for more than 90 days.",
    "Link the HR and IT off-boarding processes."
   ],
   "risk": "High",
   "urgency": "Immediate",
   "justification": "Active accounts of former staff are a direct path for unauthorized access, often by people who know the bank's systems well.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 8.2.5 (p. 182): \"Access for terminated users is immediately revoked.\"\n\nPCI DSS v4.0.1, Requirement 8.2.6 (p. 183): \"Inactive user accounts are removed or disabled within 90 days of inactivity.\"\n\nNIST CSF 2.0 (NIST CSWP 29), PR.AA-01 (p. 19): \"Identities and credentials for authorized users, services, and hardware are managed by the organization\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 8.2.5",
     "page": "182",
     "quote": "Access for terminated users is immediately revoked.",
     "raw": "PCI DSS v4.0.1, Requirement 8.2.5 (p. 182): \"Access for terminated users is immediately revoked.\""
    },
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 8.2.6",
     "page": "183",
     "quote": "Inactive user accounts are removed or disabled within 90 days of inactivity.",
     "raw": "PCI DSS v4.0.1, Requirement 8.2.6 (p. 183): \"Inactive user accounts are removed or disabled within 90 days of inactivity.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.AA-01",
     "page": "19",
     "quote": "Identities and credentials for authorized users, services, and hardware are managed by the organization",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.AA-01 (p. 19): \"Identities and credentials for authorized users, services, and hardware are managed by the organization\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "يفقد الموظفون المغادرون صلاحياتهم فوراً، وتُعطَّل الحسابات غير النشطة خلال 90 يوماً.",
    "question": "هل يتم إلغاء صلاحيات المستخدمين الذين انتهت خدمتهم فوراً، وهل تُحذف الحسابات غير النشطة أو تُعطَّل خلال 90 يوماً؟",
    "simple": "عندما يغادر شخص ما البنك، هل يتم إيقاف صلاحياته فوراً، وهل يتم تعطيل الحسابات التي لم يستخدمها أحد منذ 90 يوماً؟",
    "actions": [
     "تعطيل حسابات المغادرين فورًا عند انتهاء عملهم أو عقدهم.",
     "تعطيل أو إزالة الحسابات غير النشطة لأكثر من 90 يومًا.",
     "ربط إجراءات إنهاء الخدمة بين الموارد البشرية وتقنية المعلومات."
    ],
    "justification": "الحسابات النشطة لموظفين سابقين طريق مباشر للوصول غير المصرح به، وغالباً من قِبل أشخاص يعرفون أنظمة البنك جيداً."
   }
  },
  {
   "id": 10,
   "section": "Access Control & Identity Management",
   "tldr": "Accounts lock after repeated failed logins and passwords are strong.",
   "standards": [
    "PCI DSS v4.0.1 Req. 8.3.4",
    "PCI DSS v4.0.1 Req. 8.3.6",
    "NIST CSF 2.0 PR.AA-03"
   ],
   "question": "Are user IDs locked after no more than 10 failed attempts for at least 30 minutes, and do passwords meet the minimum length and complexity?",
   "simple": "Does the system lock an account after too many wrong passwords (no more than 10 tries), keep it locked for at least 30 minutes, and require strong passwords?",
   "terms": [
    "Account lockout",
    "Password complexity"
   ],
   "actions": [
    "Configure account lockout on directory services and key applications.",
    "Test that accounts lock after repeated wrong passwords.",
    "Enforce a password policy of at least 12 characters (or 8 if unsupported), with numbers and letters."
   ],
   "risk": "Medium",
   "urgency": "Within 1–2 weeks",
   "justification": "Weak passwords and unlimited guessing allow brute-force and password-spraying attacks.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 8.3.4 (p. 189): \"Invalid authentication attempts are limited by: • Locking out the user ID after not more than 10 attempts. • Setting the lockout duration to a minimum of 30 minutes or until the user’s identity is confirmed.\"\n\nPCI DSS v4.0.1, Requirement 8.3.6 (p. 190): \"If passwords/passphrases are used as authentication factors to meet Requirement 8.3.1, they meet the following minimum level of complexity: • A minimum length of 12 characters (or IF the system does not support 12 characters, a minimum length of eight characters). • Contain both numeric and alphabetic characters.\"\n\nNIST CSF 2.0 (NIST CSWP 29), PR.AA-03 (p. 19): \"Users, services, and hardware are authenticated\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 8.3.4",
     "page": "189",
     "quote": "Invalid authentication attempts are limited by: • Locking out the user ID after not more than 10 attempts. • Setting the lockout duration to a minimum of 30 minutes or until the user’s identity is confirmed.",
     "raw": "PCI DSS v4.0.1, Requirement 8.3.4 (p. 189): \"Invalid authentication attempts are limited by: • Locking out the user ID after not more than 10 attempts. • Setting the lockout duration to a minimum of 30 minutes or until the user’s identity is confirmed.\""
    },
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 8.3.6",
     "page": "190",
     "quote": "If passwords/passphrases are used as authentication factors to meet Requirement 8.3.1, they meet the following minimum level of complexity: • A minimum length of 12 characters (or IF the system does not support 12 characters, a minimum length of eight characters). • Contain both numeric and alphabetic characters.",
     "raw": "PCI DSS v4.0.1, Requirement 8.3.6 (p. 190): \"If passwords/passphrases are used as authentication factors to meet Requirement 8.3.1, they meet the following minimum level of complexity: • A minimum length of 12 characters (or IF the system does not support 12 characters, a minimum length of eight characters). • Contain both numeric and alphabetic characters.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.AA-03",
     "page": "19",
     "quote": "Users, services, and hardware are authenticated",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.AA-03 (p. 19): \"Users, services, and hardware are authenticated\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "تُقفل الحسابات بعد محاولات دخول فاشلة متكررة، وكلمات المرور قوية.",
    "question": "هل يتم قفل معرِّفات المستخدمين بعد ما لا يزيد على 10 محاولات فاشلة لمدة 30 دقيقة على الأقل، وهل تستوفي كلمات المرور الحد الأدنى من الطول والتعقيد؟",
    "simple": "هل يقوم النظام بقفل الحساب بعد عدد كبير من كلمات المرور الخاطئة (لا يزيد على 10 محاولات)، ويُبقيه مقفلاً لمدة 30 دقيقة على الأقل، ويشترط كلمات مرور قوية؟",
    "actions": [
     "ضبط قفل الحسابات في خدمات الدليل والتطبيقات الرئيسية.",
     "اختبار قفل الحسابات بعد تكرار إدخال كلمات مرور خاطئة.",
     "فرض سياسة كلمات مرور لا تقل عن 12 خانة (أو 8 إذا لم يدعم النظام ذلك) تتضمن أرقامًا وحروفًا."
    ],
    "justification": "كلمات المرور الضعيفة والتخمين غير المحدود يتيحان هجمات القوة الغاشمة ورش كلمات المرور."
   }
  },
  {
   "id": 11,
   "section": "Access Control & Identity Management",
   "tldr": "MFA is required for all access into the card data environment.",
   "standards": [
    "PCI DSS v4.0.1 Req. 8.4.1",
    "PCI DSS v4.0.1 Req. 8.4.2",
    "NIST CSF 2.0 PR.AA-03"
   ],
   "question": "Is multi-factor authentication enforced for all non-console access into the cardholder data environment (CDE), including administrators?",
   "simple": "When people, especially IT administrators, connect to the card-data systems over the network, do they need more than just a password, such as a code on their phone?",
   "terms": [
    "MFA (multi-factor authentication)",
    "Non-console access",
    "CDE (cardholder data environment)",
    "Administrator"
   ],
   "actions": [
    "Enforce MFA for all admin and user access to CDE systems.",
    "Configure systems so that no login succeeds without the second factor.",
    "Remove MFA exclusions, or formally document and approve any exception."
   ],
   "risk": "High",
   "urgency": "Immediate",
   "justification": "Stolen passwords alone would otherwise give attackers direct access to card data.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 8.4.1 (p. 198): \"MFA is implemented for all non-console access into the CDE for personnel with administrative access.\"\n\nPCI DSS v4.0.1, Requirement 8.4.2 (p. 199): \"MFA is implemented for all non-console access into the CDE.\"\n\nNIST CSF 2.0 (NIST CSWP 29), PR.AA-03 (p. 19): \"Users, services, and hardware are authenticated\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 8.4.1",
     "page": "198",
     "quote": "MFA is implemented for all non-console access into the CDE for personnel with administrative access.",
     "raw": "PCI DSS v4.0.1, Requirement 8.4.1 (p. 198): \"MFA is implemented for all non-console access into the CDE for personnel with administrative access.\""
    },
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 8.4.2",
     "page": "199",
     "quote": "MFA is implemented for all non-console access into the CDE.",
     "raw": "PCI DSS v4.0.1, Requirement 8.4.2 (p. 199): \"MFA is implemented for all non-console access into the CDE.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.AA-03",
     "page": "19",
     "quote": "Users, services, and hardware are authenticated",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.AA-03 (p. 19): \"Users, services, and hardware are authenticated\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "المصادقة متعددة العوامل مطلوبة لكل وصول إلى بيئة بيانات البطاقات.",
    "question": "هل يتم فرض المصادقة متعددة العوامل على كل وصول غير مباشر (عبر الشبكة) إلى بيئة بيانات حاملي البطاقات (CDE)، بما في ذلك المسؤولون؟",
    "simple": "عندما يتصل الأشخاص، وخاصة مسؤولو تقنية المعلومات، بأنظمة بيانات البطاقات عبر الشبكة، هل يحتاجون إلى أكثر من كلمة مرور، مثل رمز يصل إلى هاتفهم؟",
    "actions": [
     "فرض المصادقة متعددة العوامل على كل وصول إداري أو للمستخدمين إلى أنظمة بيئة بيانات البطاقات.",
     "ضبط الأنظمة بحيث لا ينجح أي تسجيل دخول دون العامل الثاني.",
     "إلغاء استثناءات المصادقة متعددة العوامل، أو توثيق أي استثناء واعتماده رسميًا."
    ],
    "justification": "وإلا فإن كلمات المرور المسروقة وحدها ستمنح المهاجمين وصولاً مباشراً إلى بيانات البطاقات."
   }
  },
  {
   "id": 12,
   "section": "Access Control & Identity Management",
   "tldr": "MFA is required for all remote access.",
   "standards": [
    "PCI DSS v4.0.1 Req. 8.4.3",
    "NIST CSF 2.0 PR.AA-03"
   ],
   "question": "Is MFA implemented for all remote access from outside the bank's network that could access or impact the CDE, including vendor access?",
   "simple": "Whenever anyone, staff or vendor, connects from outside the bank (e.g., from home), do they need a second proof of identity in addition to their password?",
   "terms": [
    "Remote access",
    "MFA (multi-factor authentication)",
    "CDE (cardholder data environment)"
   ],
   "actions": [
    "Identify all remote access methods (VPN, remote desktop, vendor portals).",
    "Enforce MFA on every remote access method.",
    "Require MFA on all vendor remote access accounts."
   ],
   "risk": "High",
   "urgency": "Immediate",
   "justification": "Remote access is one of the most common entry points in breaches; MFA blocks most stolen-credential attacks.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 8.4.3 (p. 202): \"MFA is implemented for all remote access originating from outside the entity’s network that could access or impact the CDE.\"\n\nNIST CSF 2.0 (NIST CSWP 29), PR.AA-03 (p. 19): \"Users, services, and hardware are authenticated\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 8.4.3",
     "page": "202",
     "quote": "MFA is implemented for all remote access originating from outside the entity’s network that could access or impact the CDE.",
     "raw": "PCI DSS v4.0.1, Requirement 8.4.3 (p. 202): \"MFA is implemented for all remote access originating from outside the entity’s network that could access or impact the CDE.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.AA-03",
     "page": "19",
     "quote": "Users, services, and hardware are authenticated",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.AA-03 (p. 19): \"Users, services, and hardware are authenticated\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "المصادقة متعددة العوامل مطلوبة لكل وصول عن بُعد.",
    "question": "هل يتم تطبيق المصادقة متعددة العوامل على كل وصول عن بُعد من خارج شبكة البنك قد يصل إلى بيئة CDE أو يؤثر عليها، بما في ذلك وصول الموردين؟",
    "simple": "كلما اتصل أي شخص، موظفاً كان أو مورداً، من خارج البنك (مثلاً من المنزل)، هل يحتاج إلى إثبات هوية ثانٍ إضافةً إلى كلمة المرور؟",
    "actions": [
     "حصر جميع وسائل الوصول عن بُعد (VPN، سطح المكتب البعيد، بوابات الموردين).",
     "فرض المصادقة متعددة العوامل على كل وسيلة وصول عن بُعد.",
     "إلزام جميع حسابات الوصول عن بُعد الخاصة بالموردين بالمصادقة متعددة العوامل."
    ],
    "justification": "الوصول عن بُعد من أكثر نقاط الدخول شيوعاً في حوادث الاختراق؛ والمصادقة متعددة العوامل تمنع معظم الهجمات التي تستخدم بيانات دخول مسروقة."
   }
  },
  {
   "id": 13,
   "section": "Physical Security",
   "tldr": "Physical entry to card data systems is restricted and managed.",
   "standards": [
    "PCI DSS v4.0.1 Req. 9.2.1",
    "PCI DSS v4.0.1 Req. 9.3.1",
    "NIST CSF 2.0 PR.AA-06"
   ],
   "question": "Are facility entry controls in place to restrict physical access to CDE systems, with procedures for authorizing, changing, and revoking staff physical access?",
   "simple": "Are the rooms that hold card-data systems locked and controlled (badges, guards, etc.), and is there a clear process for giving, changing and removing building access?",
   "terms": [
    "Entry controls",
    "Physical access",
    "CDE (cardholder data environment)"
   ],
   "actions": [
    "Control entry to data centres and server rooms with badges and locks.",
    "Implement a formal process for issuing and revoking badges.",
    "Regularly reconcile badge access lists with current staff lists."
   ],
   "risk": "Medium",
   "urgency": "Within 1–3 months",
   "justification": "Physical access can bypass network controls entirely, for example by plugging a device into a server.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 9.2.1 (p. 213): \"Appropriate facility entry controls are in place to restrict physical access to systems in the CDE.\"\n\nPCI DSS v4.0.1, Requirement 9.3.1 (p. 217): \"Procedures are implemented for authorizing and managing physical access of personnel to the CDE, including: • Identifying personnel. • Managing changes to an individual’s physical access requirements. • Revoking or terminating personnel identification. • Limiting access to the identification process or system to authorized personnel.\"\n\nNIST CSF 2.0 (NIST CSWP 29), PR.AA-06 (p. 20): \"Physical access to assets is managed, monitored, and enforced commensurate with risk\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 9.2.1",
     "page": "213",
     "quote": "Appropriate facility entry controls are in place to restrict physical access to systems in the CDE.",
     "raw": "PCI DSS v4.0.1, Requirement 9.2.1 (p. 213): \"Appropriate facility entry controls are in place to restrict physical access to systems in the CDE.\""
    },
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 9.3.1",
     "page": "217",
     "quote": "Procedures are implemented for authorizing and managing physical access of personnel to the CDE, including: • Identifying personnel. • Managing changes to an individual’s physical access requirements. • Revoking or terminating personnel identification. • Limiting access to the identification process or system to authorized personnel.",
     "raw": "PCI DSS v4.0.1, Requirement 9.3.1 (p. 217): \"Procedures are implemented for authorizing and managing physical access of personnel to the CDE, including: • Identifying personnel. • Managing changes to an individual’s physical access requirements. • Revoking or terminating personnel identification. • Limiting access to the identification process or system to authorized personnel.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.AA-06",
     "page": "20",
     "quote": "Physical access to assets is managed, monitored, and enforced commensurate with risk",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.AA-06 (p. 20): \"Physical access to assets is managed, monitored, and enforced commensurate with risk\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "الدخول المادي إلى أنظمة بيانات البطاقات مقيَّد ومُدار.",
    "question": "هل توجد ضوابط للدخول إلى المنشآت تقيّد الوصول المادي إلى أنظمة CDE، مع إجراءات لمنح صلاحيات الدخول المادي للموظفين وتعديلها وإلغائها؟",
    "simple": "هل الغرف التي تحتوي على أنظمة بيانات البطاقات مقفلة وخاضعة للرقابة (بطاقات دخول، حراس، إلخ)، وهل توجد آلية واضحة لمنح صلاحيات دخول المبنى وتعديلها وسحبها؟",
    "actions": [
     "التحكم في دخول مراكز البيانات وغرف الخوادم باستخدام البطاقات والأقفال.",
     "تطبيق إجراء رسمي لإصدار بطاقات الدخول وإلغائها.",
     "مطابقة قوائم صلاحيات الدخول بانتظام مع قوائم الموظفين الحاليين."
    ],
    "justification": "الوصول المادي يمكنه تجاوز ضوابط الشبكة بالكامل، على سبيل المثال بتوصيل جهاز بأحد الخوادم."
   }
  },
  {
   "id": 14,
   "section": "Physical Security",
   "tldr": "Media with card data is secured and paper records are securely destroyed.",
   "standards": [
    "PCI DSS v4.0.1 Req. 9.4.1",
    "PCI DSS v4.0.1 Req. 9.4.6",
    "NIST CSF 2.0 PR.DS-01"
   ],
   "question": "Is all media containing cardholder data physically secured, and are hard-copy materials cross-cut shredded, incinerated, or pulped when no longer needed?",
   "simple": "Are USB drives, backup tapes and papers containing card numbers kept locked away, and are papers properly destroyed when no longer needed?",
   "terms": [
    "Media",
    "Cardholder data",
    "Cross-cut shredding",
    "Pulping"
   ],
   "actions": [
    "Store backup tapes, drives and paper records containing card data in secure locations.",
    "Securely destroy media that is no longer needed and keep any vendor destruction certificates.",
    "Keep bins holding material awaiting destruction locked."
   ],
   "risk": "Medium",
   "urgency": "Within 1–3 months",
   "justification": "Lost or discarded media and paper are a simple, low-tech way for card data to leak.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 9.4.1 (p. 221): \"All media with cardholder data is physically secured.\"\n\nPCI DSS v4.0.1, Requirement 9.4.6 (p. 226): \"Hard-copy materials with cardholder data are destroyed when no longer needed for business or legal reasons, as follows: • Materials are cross-cut shredded, incinerated, or pulped so that cardholder data cannot be reconstructed. • Materials are stored in secure storage containers prior to destruction.\"\n\nNIST CSF 2.0 (NIST CSWP 29), PR.DS-01 (p. 20): \"The confidentiality, integrity, and availability of data-at-rest are protected\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 9.4.1",
     "page": "221",
     "quote": "All media with cardholder data is physically secured.",
     "raw": "PCI DSS v4.0.1, Requirement 9.4.1 (p. 221): \"All media with cardholder data is physically secured.\""
    },
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 9.4.6",
     "page": "226",
     "quote": "Hard-copy materials with cardholder data are destroyed when no longer needed for business or legal reasons, as follows: • Materials are cross-cut shredded, incinerated, or pulped so that cardholder data cannot be reconstructed. • Materials are stored in secure storage containers prior to destruction.",
     "raw": "PCI DSS v4.0.1, Requirement 9.4.6 (p. 226): \"Hard-copy materials with cardholder data are destroyed when no longer needed for business or legal reasons, as follows: • Materials are cross-cut shredded, incinerated, or pulped so that cardholder data cannot be reconstructed. • Materials are stored in secure storage containers prior to destruction.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.DS-01",
     "page": "20",
     "quote": "The confidentiality, integrity, and availability of data-at-rest are protected",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.DS-01 (p. 20): \"The confidentiality, integrity, and availability of data-at-rest are protected\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "وسائط التخزين التي تحوي بيانات البطاقات مؤمَّنة، والسجلات الورقية تُتلف بشكل آمن.",
    "question": "هل جميع وسائط التخزين التي تحتوي على بيانات حاملي البطاقات مؤمَّنة مادياً، وهل يتم تقطيع المواد الورقية تقطيعاً متقاطعاً أو حرقها أو تحويلها إلى عجينة عند انتهاء الحاجة إليها؟",
    "simple": "هل يتم حفظ وحدات USB وأشرطة النسخ الاحتياطي والأوراق التي تحتوي على أرقام البطاقات في أماكن مقفلة، وهل يتم إتلاف الأوراق بشكل صحيح عند انتهاء الحاجة إليها؟",
    "actions": [
     "حفظ أشرطة النسخ الاحتياطي والأقراص والسجلات الورقية التي تحتوي على بيانات البطاقات في أماكن آمنة.",
     "إتلاف الوسائط التي لم تعد مطلوبة بشكل آمن والاحتفاظ بشهادات الإتلاف من المورد إن وجدت.",
     "إبقاء حاويات المواد المنتظرة للإتلاف مقفلة."
    ],
    "justification": "الوسائط والأوراق المفقودة أو المُلقاة طريقة بسيطة وغير تقنية لتسريب بيانات البطاقات."
   }
  },
  {
   "id": 15,
   "section": "Network & Infrastructure Security",
   "tldr": "Firewall rules follow standards and only approved ports are open.",
   "standards": [
    "PCI DSS v4.0.1 Req. 1.2.1",
    "PCI DSS v4.0.1 Req. 1.2.5",
    "NIST CSF 2.0 PR.IR-01"
   ],
   "question": "Are network security control (firewall) rulesets defined in configuration standards, and are all allowed services, protocols, and ports approved with a business need?",
   "simple": "Are the firewall rules written down in an official standard, and is every type of traffic that is allowed through approved and needed for the business?",
   "terms": [
    "NSC (network security control)",
    "Firewall",
    "Ruleset",
    "Service",
    "Protocol",
    "Port"
   ],
   "actions": [
    "Define and maintain firewall configuration standards.",
    "Align the rulesets of all key firewalls with these standards.",
    "Document a business justification and approval for each allowed port and protocol."
   ],
   "risk": "High",
   "urgency": "Within 1–2 weeks",
   "justification": "Unnecessary open ports give attackers extra ways into the network.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 1.2.1 (p. 42): \"Configuration standards for NSC rulesets are: • Defined. • Implemented. • Maintained.\"\n\nPCI DSS v4.0.1, Requirement 1.2.5 (p. 47): \"All services, protocols, and ports allowed are identified, approved, and have a defined business need.\"\n\nNIST CSF 2.0 (NIST CSWP 29), PR.IR-01 (p. 20): \"Networks and environments are protected from unauthorized logical access and usage\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 1.2.1",
     "page": "42",
     "quote": "Configuration standards for NSC rulesets are: • Defined. • Implemented. • Maintained.",
     "raw": "PCI DSS v4.0.1, Requirement 1.2.1 (p. 42): \"Configuration standards for NSC rulesets are: • Defined. • Implemented. • Maintained.\""
    },
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 1.2.5",
     "page": "47",
     "quote": "All services, protocols, and ports allowed are identified, approved, and have a defined business need.",
     "raw": "PCI DSS v4.0.1, Requirement 1.2.5 (p. 47): \"All services, protocols, and ports allowed are identified, approved, and have a defined business need.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.IR-01",
     "page": "20",
     "quote": "Networks and environments are protected from unauthorized logical access and usage",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.IR-01 (p. 20): \"Networks and environments are protected from unauthorized logical access and usage\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "قواعد الجدار الناري تتبع المعايير، والمنافذ المفتوحة معتمدة فقط.",
    "question": "هل مجموعات قواعد ضوابط أمن الشبكة (الجدار الناري) محددة في معايير الإعداد، وهل جميع الخدمات والبروتوكولات والمنافذ المسموح بها معتمدة ولها حاجة عمل؟",
    "simple": "هل قواعد الجدار الناري مكتوبة في معيار رسمي، وهل كل نوع من حركة البيانات المسموح بمرورها معتمد ومطلوب لأغراض العمل؟",
    "actions": [
     "وضع معايير لإعدادات الجدار الناري وتحديثها.",
     "مواءمة قواعد جميع الجدران النارية الرئيسية مع هذه المعايير.",
     "توثيق مبرر العمل والموافقة لكل منفذ وبروتوكول مسموح به."
    ],
    "justification": "المنافذ المفتوحة غير الضرورية تمنح المهاجمين طرقاً إضافية لدخول الشبكة."
   }
  },
  {
   "id": 16,
   "section": "Network & Infrastructure Security",
   "tldr": "Traffic into and out of the card data environment is restricted.",
   "standards": [
    "PCI DSS v4.0.1 Req. 1.3.1",
    "PCI DSS v4.0.1 Req. 1.3.2",
    "NIST CSF 2.0 PR.IR-01"
   ],
   "question": "Are inbound and outbound traffic to and from the CDE limited to only what is necessary, with all other traffic specifically denied?",
   "simple": "Is traffic going into and out of the card-data systems limited to only what is needed, with everything else blocked?",
   "terms": [
    "Inbound / outbound traffic",
    "CDE (cardholder data environment)",
    "Deny by default"
   ],
   "actions": [
    "Restrict inbound and outbound CDE traffic to what is necessary.",
    "Add a final \"deny all\" rule to the CDE rulesets.",
    "Remove or tighten overly broad \"any/any\" rules."
   ],
   "risk": "High",
   "urgency": "Within 1–2 weeks",
   "justification": "Restricting outbound traffic also stops attackers from sending stolen card data out of the network.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 1.3.1 (p. 51): \"Inbound traffic to the CDE is restricted as follows: • To only traffic that is necessary. • All other traffic is specifically denied.\"\n\nPCI DSS v4.0.1, Requirement 1.3.2 (p. 52): \"Outbound traffic from the CDE is restricted as follows: • To only traffic that is necessary. • All other traffic is specifically denied.\"\n\nNIST CSF 2.0 (NIST CSWP 29), PR.IR-01 (p. 20): \"Networks and environments are protected from unauthorized logical access and usage\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 1.3.1",
     "page": "51",
     "quote": "Inbound traffic to the CDE is restricted as follows: • To only traffic that is necessary. • All other traffic is specifically denied.",
     "raw": "PCI DSS v4.0.1, Requirement 1.3.1 (p. 51): \"Inbound traffic to the CDE is restricted as follows: • To only traffic that is necessary. • All other traffic is specifically denied.\""
    },
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 1.3.2",
     "page": "52",
     "quote": "Outbound traffic from the CDE is restricted as follows: • To only traffic that is necessary. • All other traffic is specifically denied.",
     "raw": "PCI DSS v4.0.1, Requirement 1.3.2 (p. 52): \"Outbound traffic from the CDE is restricted as follows: • To only traffic that is necessary. • All other traffic is specifically denied.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.IR-01",
     "page": "20",
     "quote": "Networks and environments are protected from unauthorized logical access and usage",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.IR-01 (p. 20): \"Networks and environments are protected from unauthorized logical access and usage\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "حركة البيانات من وإلى بيئة بيانات البطاقات مقيَّدة.",
    "question": "هل حركة البيانات الواردة والصادرة من وإلى بيئة CDE مقتصرة على ما هو ضروري فقط، مع رفض صريح لكل ما عداها؟",
    "simple": "هل حركة البيانات الداخلة إلى أنظمة بيانات البطاقات والخارجة منها مقتصرة على ما هو مطلوب فقط، مع حظر كل ما عدا ذلك؟",
    "actions": [
     "قصر حركة البيانات الداخلة إلى بيئة بيانات البطاقات والخارجة منها على الضروري.",
     "إضافة قاعدة ختامية «رفض الكل» إلى قواعد بيئة بيانات البطاقات.",
     "إزالة القواعد الواسعة من نوع «any/any» أو تضييقها."
    ],
    "justification": "تقييد حركة البيانات الصادرة يمنع المهاجمين أيضاً من إرسال بيانات البطاقات المسروقة إلى خارج الشبكة."
   }
  },
  {
   "id": 17,
   "section": "Network & Infrastructure Security",
   "tldr": "Firewalls separate trusted internal networks from untrusted ones.",
   "standards": [
    "PCI DSS v4.0.1 Req. 1.4.1",
    "NIST CSF 2.0 PR.IR-01"
   ],
   "question": "Are network security controls implemented between trusted networks and untrusted networks such as the internet?",
   "simple": "Is there a firewall between the bank's internal network and the internet (and any other network the bank doesn't control)?",
   "terms": [
    "NSC (network security control)",
    "Trusted network",
    "Untrusted network"
   ],
   "actions": [
    "Keep a network diagram that shows every connection to untrusted networks.",
    "Place a firewall at every connection point with an untrusted network.",
    "Remove or secure unmanaged internet connections (e.g., at branches)."
   ],
   "risk": "High",
   "urgency": "Immediate",
   "justification": "Any direct, unfiltered path from the internet to internal systems exposes the bank to attack.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 1.4.1 (p. 54): \"NSCs are implemented between trusted and untrusted networks.\"\n\nNIST CSF 2.0 (NIST CSWP 29), PR.IR-01 (p. 20): \"Networks and environments are protected from unauthorized logical access and usage\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 1.4.1",
     "page": "54",
     "quote": "NSCs are implemented between trusted and untrusted networks.",
     "raw": "PCI DSS v4.0.1, Requirement 1.4.1 (p. 54): \"NSCs are implemented between trusted and untrusted networks.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.IR-01",
     "page": "20",
     "quote": "Networks and environments are protected from unauthorized logical access and usage",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.IR-01 (p. 20): \"Networks and environments are protected from unauthorized logical access and usage\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "الجدران النارية تفصل الشبكات الداخلية الموثوقة عن الشبكات غير الموثوقة.",
    "question": "هل تم تطبيق ضوابط أمن الشبكة بين الشبكات الموثوقة والشبكات غير الموثوقة مثل الإنترنت؟",
    "simple": "هل يوجد جدار ناري بين الشبكة الداخلية للبنك والإنترنت (وأي شبكة أخرى لا يتحكم فيها البنك)؟",
    "actions": [
     "الاحتفاظ بمخطط للشبكة يوضح كل اتصال بالشبكات غير الموثوقة.",
     "وضع جدار ناري عند كل نقطة اتصال بشبكة غير موثوقة.",
     "إزالة أو تأمين اتصالات الإنترنت غير المُدارة (مثلًا في الفروع)."
    ],
    "justification": "أي مسار مباشر وغير مُرشَّح من الإنترنت إلى الأنظمة الداخلية يعرّض البنك للهجوم."
   }
  },
  {
   "id": 18,
   "section": "Network & Infrastructure Security",
   "tldr": "Wireless networks are separated from card data and vendor defaults are changed.",
   "standards": [
    "PCI DSS v4.0.1 Req. 1.3.3",
    "PCI DSS v4.0.1 Req. 2.3.1"
   ],
   "question": "Are firewalls installed between all wireless networks and the CDE, and were wireless vendor defaults (keys, passwords, SNMP) changed at installation?",
   "simple": "Is the Wi-Fi separated from the card-data systems by a firewall, and were the factory-set Wi-Fi passwords and settings changed when it was installed?",
   "terms": [
    "Wireless network",
    "Firewall",
    "Vendor defaults",
    "Encryption key",
    "SNMP"
   ],
   "actions": [
    "Maintain a list of all wireless networks, including guest Wi-Fi in branches.",
    "Deny wireless traffic into the CDE by default.",
    "Change default passwords and encryption keys on all access points."
   ],
   "risk": "Medium",
   "urgency": "Within 1–2 weeks",
   "justification": "Wireless signals reach outside the building; default settings are publicly known and easy to exploit.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 1.3.3 (p. 53): \"NSCs are installed between all wireless networks and the CDE, regardless of whether the wireless network is a CDE, such that: • All wireless traffic from wireless networks into the CDE is denied by default. • Only wireless traffic with an authorized business purpose is allowed into the CDE.\"\n\nPCI DSS v4.0.1, Requirement 2.3.1 (p. 72): \"For wireless environments connected to the CDE or transmitting account data, all wireless vendor defaults are changed at installation or are confirmed to be secure, including but not limited to: • Default wireless encryption keys. • Passwords on wireless access points. • SNMP defaults. • Any other security-related wireless vendor defaults.\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 1.3.3",
     "page": "53",
     "quote": "NSCs are installed between all wireless networks and the CDE, regardless of whether the wireless network is a CDE, such that: • All wireless traffic from wireless networks into the CDE is denied by default. • Only wireless traffic with an authorized business purpose is allowed into the CDE.",
     "raw": "PCI DSS v4.0.1, Requirement 1.3.3 (p. 53): \"NSCs are installed between all wireless networks and the CDE, regardless of whether the wireless network is a CDE, such that: • All wireless traffic from wireless networks into the CDE is denied by default. • Only wireless traffic with an authorized business purpose is allowed into the CDE.\""
    },
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 2.3.1",
     "page": "72",
     "quote": "For wireless environments connected to the CDE or transmitting account data, all wireless vendor defaults are changed at installation or are confirmed to be secure, including but not limited to: • Default wireless encryption keys. • Passwords on wireless access points. • SNMP defaults. • Any other security-related wireless vendor defaults.",
     "raw": "PCI DSS v4.0.1, Requirement 2.3.1 (p. 72): \"For wireless environments connected to the CDE or transmitting account data, all wireless vendor defaults are changed at installation or are confirmed to be secure, including but not limited to: • Default wireless encryption keys. • Passwords on wireless access points. • SNMP defaults. • Any other security-related wireless vendor defaults.\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "الشبكات اللاسلكية مفصولة عن بيانات البطاقات، والإعدادات الافتراضية للمصنّع تم تغييرها.",
    "question": "هل تم تركيب جدران نارية بين جميع الشبكات اللاسلكية وبيئة CDE، وهل تم تغيير الإعدادات الافتراضية للمصنّع للشبكات اللاسلكية (المفاتيح، كلمات المرور، SNMP) عند التركيب؟",
    "simple": "هل شبكة الواي فاي مفصولة عن أنظمة بيانات البطاقات بجدار ناري، وهل تم تغيير كلمات المرور والإعدادات المضبوطة من المصنع عند تركيبها؟",
    "actions": [
     "الاحتفاظ بقائمة بجميع الشبكات اللاسلكية، بما فيها شبكة الضيوف في الفروع.",
     "حظر حركة البيانات اللاسلكية إلى بيئة بيانات البطاقات بشكل افتراضي.",
     "تغيير كلمات المرور ومفاتيح التشفير الافتراضية في جميع نقاط الوصول."
    ],
    "justification": "إشارات الشبكات اللاسلكية تصل إلى خارج المبنى؛ والإعدادات الافتراضية معروفة للعامة ويسهل استغلالها."
   }
  },
  {
   "id": 19,
   "section": "Network & Infrastructure Security",
   "tldr": "Network segmentation is tested by penetration testing.",
   "standards": [
    "PCI DSS v4.0.1 Req. 11.4.5",
    "NIST CSF 2.0 PR.IR-01"
   ],
   "question": "If segmentation is used to isolate the CDE, are segmentation controls penetration-tested at least every 12 months and after any changes?",
   "simple": "If the bank keeps its card-data systems in a separate, walled-off part of the network, does it hire experts to try to break through that wall at least once a year and after any change?",
   "terms": [
    "Segmentation",
    "Penetration test",
    "CDE (cardholder data environment)"
   ],
   "actions": [
    "Conduct penetration testing of network segmentation at the required intervals.",
    "Ensure testing covers all segmentation methods in use.",
    "Fix any segmentation failures and retest to confirm the fix."
   ],
   "risk": "High",
   "urgency": "Within 1–3 months",
   "justification": "If segmentation fails silently, the whole network becomes in scope and card data can be reached from anywhere.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 11.4.5 (p. 279): \"If segmentation is used to isolate the CDE from other networks, penetration tests are performed on segmentation controls as follows: • At least once every 12 months and after any changes to segmentation controls/methods • Covering all segmentation controls/methods in use. • According to the entity’s defined penetration testing methodology. • Confirming that the segmentation controls/methods are operational and effective, and isolate the CDE from all out-of-scope systems. • Confirming effectiveness of any use of isolation to separate systems with differing security levels (see Requirement 2.2.3). • Performed by a qualified internal resource or qualified external third party. • Organizational independence of the tester exists (not required to be a QSA or ASV).\"\n\nNIST CSF 2.0 (NIST CSWP 29), PR.IR-01 (p. 20): \"Networks and environments are protected from unauthorized logical access and usage\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 11.4.5",
     "page": "279",
     "quote": "If segmentation is used to isolate the CDE from other networks, penetration tests are performed on segmentation controls as follows: • At least once every 12 months and after any changes to segmentation controls/methods • Covering all segmentation controls/methods in use. • According to the entity’s defined penetration testing methodology. • Confirming that the segmentation controls/methods are operational and effective, and isolate the CDE from all out-of-scope systems. • Confirming effectiveness of any use of isolation to separate systems with differing security levels (see Requirement 2.2.3). • Performed by a qualified internal resource or qualified external third party. • Organizational independence of the tester exists (not required to be a QSA or ASV).",
     "raw": "PCI DSS v4.0.1, Requirement 11.4.5 (p. 279): \"If segmentation is used to isolate the CDE from other networks, penetration tests are performed on segmentation controls as follows: • At least once every 12 months and after any changes to segmentation controls/methods • Covering all segmentation controls/methods in use. • According to the entity’s defined penetration testing methodology. • Confirming that the segmentation controls/methods are operational and effective, and isolate the CDE from all out-of-scope systems. • Confirming effectiveness of any use of isolation to separate systems with differing security levels (see Requirement 2.2.3). • Performed by a qualified internal resource or qualified external third party. • Organizational independence of the tester exists (not required to be a QSA or ASV).\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.IR-01",
     "page": "20",
     "quote": "Networks and environments are protected from unauthorized logical access and usage",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.IR-01 (p. 20): \"Networks and environments are protected from unauthorized logical access and usage\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "يتم اختبار تقسيم الشبكة عبر اختبار الاختراق.",
    "question": "إذا كان تقسيم الشبكة مستخدماً لعزل بيئة CDE، فهل تخضع ضوابط التقسيم لاختبار الاختراق مرة كل 12 شهراً على الأقل وبعد أي تغييرات؟",
    "simple": "إذا كان البنك يضع أنظمة بيانات البطاقات في جزء منفصل ومعزول من الشبكة، فهل يستعين بخبراء لمحاولة اختراق هذا العزل مرة في السنة على الأقل وبعد أي تغيير؟",
    "actions": [
     "إجراء اختبار اختراق لتجزئة الشبكة في المواعيد المطلوبة.",
     "ضمان أن يشمل الاختبار جميع أساليب التجزئة المستخدمة.",
     "معالجة أي إخفاق في التجزئة وإعادة الاختبار للتأكد من المعالجة."
    ],
    "justification": "إذا فشل التقسيم دون أن يلاحظ أحد، تصبح الشبكة بأكملها ضمن النطاق ويمكن الوصول إلى بيانات البطاقات من أي مكان."
   }
  },
  {
   "id": 20,
   "section": "Asset & Configuration Management",
   "tldr": "A current inventory of in-scope systems is maintained.",
   "standards": [
    "PCI DSS v4.0.1 Req. 12.5.1",
    "NIST CSF 2.0 ID.AM-01",
    "NIST CSF 2.0 ID.AM-02"
   ],
   "question": "Is there an up-to-date inventory of all system components in scope for PCI DSS, with a description of each one's function?",
   "simple": "Does the bank have a complete, current list of all equipment and software involved with card data, with a note of what each one does?",
   "terms": [
    "Inventory",
    "System components",
    "In scope",
    "PCI DSS"
   ],
   "actions": [
    "Maintain an inventory of all in-scope systems.",
    "Add any missing systems and keep the inventory complete.",
    "Assign an inventory owner and set how often it is updated."
   ],
   "risk": "Medium",
   "urgency": "Within 1–3 months",
   "justification": "You cannot protect systems you don't know exist; unknown systems are usually unpatched.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 12.5.1 (p. 304): \"An inventory of system components that are in scope for PCI DSS, including a description of function/use, is maintained and kept current.\"\n\nNIST CSF 2.0 (NIST CSWP 29), ID.AM-01 (p. 18): \"Inventories of hardware managed by the organization are maintained\"\n\nNIST CSF 2.0 (NIST CSWP 29), ID.AM-02 (p. 18): \"Inventories of software, services, and systems managed by the organization are maintained\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 12.5.1",
     "page": "304",
     "quote": "An inventory of system components that are in scope for PCI DSS, including a description of function/use, is maintained and kept current.",
     "raw": "PCI DSS v4.0.1, Requirement 12.5.1 (p. 304): \"An inventory of system components that are in scope for PCI DSS, including a description of function/use, is maintained and kept current.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "ID.AM-01",
     "page": "18",
     "quote": "Inventories of hardware managed by the organization are maintained",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), ID.AM-01 (p. 18): \"Inventories of hardware managed by the organization are maintained\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "ID.AM-02",
     "page": "18",
     "quote": "Inventories of software, services, and systems managed by the organization are maintained",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), ID.AM-02 (p. 18): \"Inventories of software, services, and systems managed by the organization are maintained\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "يتم الاحتفاظ بقائمة جرد محدَّثة للأنظمة المشمولة بالنطاق.",
    "question": "هل توجد قائمة جرد محدَّثة لجميع مكونات النظام المشمولة بنطاق PCI DSS، مع وصف لوظيفة كل منها؟",
    "simple": "هل لدى البنك قائمة كاملة ومحدَّثة بجميع الأجهزة والبرامج المرتبطة ببيانات البطاقات، مع ملاحظة توضح وظيفة كل منها؟",
    "actions": [
     "الاحتفاظ بجرد لجميع الأنظمة داخل النطاق.",
     "إضافة أي أنظمة ناقصة والحفاظ على اكتمال الجرد.",
     "تعيين مسؤول عن الجرد وتحديد وتيرة تحديثه."
    ],
    "justification": "لا يمكنك حماية أنظمة لا تعرف بوجودها؛ والأنظمة غير المعروفة عادةً ما تكون غير محدَّثة."
   }
  },
  {
   "id": 21,
   "section": "Asset & Configuration Management",
   "tldr": "Systems are hardened using configuration standards.",
   "standards": [
    "PCI DSS v4.0.1 Req. 2.2.1",
    "NIST CSF 2.0 PR.PS-01"
   ],
   "question": "Are configuration standards developed, implemented, and maintained for all system components, consistent with industry hardening standards (e.g., CIS Benchmarks)?",
   "simple": "Does the bank have written 'secure setup' rules for every type of system, based on recognized industry guides, and are they actually applied?",
   "terms": [
    "Configuration standard",
    "Hardening",
    "CIS Benchmarks"
   ],
   "actions": [
    "Define hardening standards for servers, databases and network devices.",
    "Base the standards on a recognised industry hardening source.",
    "Configure all systems according to the standards and correct any deviations."
   ],
   "risk": "Medium",
   "urgency": "Within 1–3 months",
   "justification": "Default installations often have unnecessary services and weak settings that attackers know how to exploit.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 2.2.1 (p. 64): \"Configuration standards are developed, implemented, and maintained to: • Cover all system components. • Address all known security vulnerabilities. • Be consistent with industry-accepted system hardening standards or vendor hardening recommendations. • Be updated as new vulnerability issues are identified, as defined in Requirement 6.3.1. • Be applied when new systems are configured and verified as in place before or immediately after a system component is connected to a production environment.\"\n\nNIST CSF 2.0 (NIST CSWP 29), PR.PS-01 (p. 20): \"Configuration management practices are established and applied\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 2.2.1",
     "page": "64",
     "quote": "Configuration standards are developed, implemented, and maintained to: • Cover all system components. • Address all known security vulnerabilities. • Be consistent with industry-accepted system hardening standards or vendor hardening recommendations. • Be updated as new vulnerability issues are identified, as defined in Requirement 6.3.1. • Be applied when new systems are configured and verified as in place before or immediately after a system component is connected to a production environment.",
     "raw": "PCI DSS v4.0.1, Requirement 2.2.1 (p. 64): \"Configuration standards are developed, implemented, and maintained to: • Cover all system components. • Address all known security vulnerabilities. • Be consistent with industry-accepted system hardening standards or vendor hardening recommendations. • Be updated as new vulnerability issues are identified, as defined in Requirement 6.3.1. • Be applied when new systems are configured and verified as in place before or immediately after a system component is connected to a production environment.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.PS-01",
     "page": "20",
     "quote": "Configuration management practices are established and applied",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.PS-01 (p. 20): \"Configuration management practices are established and applied\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "يتم تحصين الأنظمة باستخدام معايير الإعداد.",
    "question": "هل تم وضع معايير إعداد وتطبيقها والمحافظة عليها لجميع مكونات النظام، بما يتوافق مع معايير التحصين المعتمدة في القطاع (مثل CIS Benchmarks)؟",
    "simple": "هل لدى البنك قواعد مكتوبة لـ\"الإعداد الآمن\" لكل نوع من الأنظمة، مبنية على أدلة معترف بها في القطاع، وهل يتم تطبيقها فعلاً؟",
    "actions": [
     "وضع معايير تحصين للخوادم وقواعد البيانات وأجهزة الشبكة.",
     "بناء المعايير على مرجع تحصين معتمد في المجال.",
     "ضبط جميع الأنظمة وفق المعايير وتصحيح أي انحرافات."
    ],
    "justification": "التثبيتات الافتراضية غالباً ما تحتوي على خدمات غير ضرورية وإعدادات ضعيفة يعرف المهاجمون كيف يستغلونها."
   }
  },
  {
   "id": 22,
   "section": "Asset & Configuration Management",
   "tldr": "Vendor default accounts are changed or disabled.",
   "standards": [
    "PCI DSS v4.0.1 Req. 2.2.2"
   ],
   "question": "Are vendor default accounts either disabled, or have their default passwords changed per Requirement 8.3.6?",
   "simple": "Have the built-in accounts that come with new systems been turned off, or had their factory passwords replaced with strong ones?",
   "terms": [
    "Vendor default account",
    "Password complexity"
   ],
   "actions": [
    "Identify default accounts on key systems (e.g., admin, sa, root).",
    "Change default passwords and disable or remove unneeded default accounts.",
    "Make changing or removing defaults a mandatory step in the system build process."
   ],
   "risk": "High",
   "urgency": "Immediate",
   "justification": "Default usernames and passwords are published online and are among the first things attackers try.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 2.2.2 (p. 65): \"Vendor default accounts are managed as follows: • If the vendor default account(s) will be used, the default password is changed per Requirement 8.3.6. • If the vendor default account(s) will not be used, the account is removed or disabled.\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 2.2.2",
     "page": "65",
     "quote": "Vendor default accounts are managed as follows: • If the vendor default account(s) will be used, the default password is changed per Requirement 8.3.6. • If the vendor default account(s) will not be used, the account is removed or disabled.",
     "raw": "PCI DSS v4.0.1, Requirement 2.2.2 (p. 65): \"Vendor default accounts are managed as follows: • If the vendor default account(s) will be used, the default password is changed per Requirement 8.3.6. • If the vendor default account(s) will not be used, the account is removed or disabled.\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "الحسابات الافتراضية للمصنّع تم تغييرها أو تعطيلها.",
    "question": "هل تم تعطيل الحسابات الافتراضية للمصنّع، أو تغيير كلمات مرورها الافتراضية وفقاً للمتطلب 8.3.6؟",
    "simple": "هل تم إيقاف الحسابات المدمجة التي تأتي مع الأنظمة الجديدة، أو استبدال كلمات مرورها المضبوطة من المصنع بكلمات مرور قوية؟",
    "actions": [
     "حصر الحسابات الافتراضية في الأنظمة الرئيسية (مثل admin وsa وroot).",
     "تغيير كلمات المرور الافتراضية وتعطيل أو إزالة الحسابات الافتراضية غير الضرورية.",
     "جعل تغيير الإعدادات الافتراضية أو إزالتها خطوة إلزامية عند تجهيز الأنظمة."
    ],
    "justification": "أسماء المستخدمين وكلمات المرور الافتراضية منشورة على الإنترنت، وهي من أول ما يجربه المهاجمون."
   }
  },
  {
   "id": 23,
   "section": "Asset & Configuration Management",
   "tldr": "Changes to production systems follow a controlled process.",
   "standards": [
    "PCI DSS v4.0.1 Req. 6.5.1",
    "NIST CSF 2.0 PR.PS-01"
   ],
   "question": "Are changes to production systems documented, assessed for security impact, approved, tested, and do they include rollback procedures?",
   "simple": "Before a live system is changed, is the change written down, checked for security risks, approved and tested, and is there a plan to undo it if it goes wrong?",
   "terms": [
    "Production system",
    "Change management",
    "Rollback"
   ],
   "actions": [
    "Manage all production changes through a formal change management system.",
    "Record a description, security impact, approval and test evidence for every change.",
    "Prepare rollback procedures for changes."
   ],
   "risk": "Medium",
   "urgency": "Within 1–3 months",
   "justification": "Uncontrolled changes can open firewall holes or break security controls without anyone noticing.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 6.5.1 (p. 155): \"Changes to all system components in the production environment are made according to established procedures that include: • Reason for, and description of, the change. • Documentation of security impact. • Documented change approval by authorized parties. • Testing to verify that the change does not adversely impact system security. • For bespoke and custom software changes, all updates are tested for compliance with Requirement 6.2.4 before being deployed into production. • Procedures to address failures and return to a secure state.\"\n\nNIST CSF 2.0 (NIST CSWP 29), PR.PS-01 (p. 20): \"Configuration management practices are established and applied\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 6.5.1",
     "page": "155",
     "quote": "Changes to all system components in the production environment are made according to established procedures that include: • Reason for, and description of, the change. • Documentation of security impact. • Documented change approval by authorized parties. • Testing to verify that the change does not adversely impact system security. • For bespoke and custom software changes, all updates are tested for compliance with Requirement 6.2.4 before being deployed into production. • Procedures to address failures and return to a secure state.",
     "raw": "PCI DSS v4.0.1, Requirement 6.5.1 (p. 155): \"Changes to all system components in the production environment are made according to established procedures that include: • Reason for, and description of, the change. • Documentation of security impact. • Documented change approval by authorized parties. • Testing to verify that the change does not adversely impact system security. • For bespoke and custom software changes, all updates are tested for compliance with Requirement 6.2.4 before being deployed into production. • Procedures to address failures and return to a secure state.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.PS-01",
     "page": "20",
     "quote": "Configuration management practices are established and applied",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.PS-01 (p. 20): \"Configuration management practices are established and applied\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "التغييرات على أنظمة الإنتاج تتبع إجراءً منضبطاً.",
    "question": "هل يتم توثيق التغييرات على أنظمة الإنتاج وتقييم أثرها الأمني واعتمادها واختبارها، وهل تتضمن إجراءات للتراجع؟",
    "simple": "قبل تغيير نظام يعمل فعلياً، هل يتم توثيق التغيير وفحص مخاطره الأمنية واعتماده واختباره، وهل توجد خطة للتراجع عنه إذا حدث خطأ؟",
    "actions": [
     "إدارة جميع تغييرات بيئة الإنتاج عبر نظام رسمي لإدارة التغيير.",
     "توثيق الوصف والأثر الأمني والموافقة ودليل الاختبار لكل تغيير.",
     "إعداد إجراءات التراجع عن التغييرات."
    ],
    "justification": "التغييرات غير المنضبطة قد تفتح ثغرات في الجدار الناري أو تعطّل الضوابط الأمنية دون أن يلاحظ أحد."
   }
  },
  {
   "id": 24,
   "section": "Vulnerability & Threat Management",
   "tldr": "New vulnerabilities are identified and risk-ranked.",
   "standards": [
    "PCI DSS v4.0.1 Req. 6.3.1",
    "NIST CSF 2.0 ID.RA-01"
   ],
   "question": "Are new security vulnerabilities identified from industry sources (e.g., CERT alerts) and assigned a risk ranking?",
   "simple": "Does the security team follow trusted alert sources to learn about new weaknesses, and rate how dangerous each one is for the bank?",
   "terms": [
    "Vulnerability",
    "CERT",
    "Risk ranking"
   ],
   "actions": [
    "Monitor recognised sources for new security vulnerabilities.",
    "Rank each vulnerability by risk (e.g., critical, high, medium).",
    "Track every identified vulnerability through to resolution."
   ],
   "risk": "Medium",
   "urgency": "Within 1–2 weeks",
   "justification": "Risk ranking decides how fast patches must be applied; without it, critical issues can wait in a queue.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 6.3.1 (p. 143): \"Security vulnerabilities are identified and managed as follows: • New security vulnerabilities are identified using industry-recognized sources for security vulnerability information, including alerts from international and national computer emergency response teams (CERTs). • Vulnerabilities are assigned a risk ranking based on industry best practices and consideration of potential impact. • Risk rankings identify, at a minimum, all vulnerabilities considered to be a high-risk or critical to the environment. • Vulnerabilities for bespoke and custom, and third-party software (for example operating systems and databases) are covered.\"\n\nNIST CSF 2.0 (NIST CSWP 29), ID.RA-01 (p. 18): \"Vulnerabilities in assets are identified, validated, and recorded\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 6.3.1",
     "page": "143",
     "quote": "Security vulnerabilities are identified and managed as follows: • New security vulnerabilities are identified using industry-recognized sources for security vulnerability information, including alerts from international and national computer emergency response teams (CERTs). • Vulnerabilities are assigned a risk ranking based on industry best practices and consideration of potential impact. • Risk rankings identify, at a minimum, all vulnerabilities considered to be a high-risk or critical to the environment. • Vulnerabilities for bespoke and custom, and third-party software (for example operating systems and databases) are covered.",
     "raw": "PCI DSS v4.0.1, Requirement 6.3.1 (p. 143): \"Security vulnerabilities are identified and managed as follows: • New security vulnerabilities are identified using industry-recognized sources for security vulnerability information, including alerts from international and national computer emergency response teams (CERTs). • Vulnerabilities are assigned a risk ranking based on industry best practices and consideration of potential impact. • Risk rankings identify, at a minimum, all vulnerabilities considered to be a high-risk or critical to the environment. • Vulnerabilities for bespoke and custom, and third-party software (for example operating systems and databases) are covered.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "ID.RA-01",
     "page": "18",
     "quote": "Vulnerabilities in assets are identified, validated, and recorded",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), ID.RA-01 (p. 18): \"Vulnerabilities in assets are identified, validated, and recorded\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "يتم تحديد الثغرات الجديدة وتصنيف مخاطرها.",
    "question": "هل يتم تحديد الثغرات الأمنية الجديدة من مصادر القطاع (مثل تنبيهات CERT) وتعيين تصنيف للمخاطر لكل منها؟",
    "simple": "هل يتابع فريق الأمن مصادر تنبيهات موثوقة لمعرفة نقاط الضعف الجديدة، ويقيّم مدى خطورة كل منها على البنك؟",
    "actions": [
     "متابعة المصادر المعتمدة لرصد الثغرات الأمنية الجديدة.",
     "تصنيف كل ثغرة حسب درجة خطورتها (مثل حرجة، عالية، متوسطة).",
     "متابعة كل ثغرة مكتشفة حتى معالجتها."
    ],
    "justification": "تصنيف المخاطر يحدد مدى سرعة تطبيق التحديثات؛ وبدونه قد تنتظر المشكلات الحرجة في الطابور."
   }
  },
  {
   "id": 25,
   "section": "Vulnerability & Threat Management",
   "tldr": "Critical patches are installed within one month.",
   "standards": [
    "PCI DSS v4.0.1 Req. 6.3.3",
    "NIST CSF 2.0 PR.PS-02"
   ],
   "question": "Are critical security patches installed within one month of release, and other patches within a risk-based time frame?",
   "simple": "Are the most dangerous security fixes from software makers installed within one month, and the other fixes on a reasonable schedule based on risk?",
   "terms": [
    "Patch",
    "Critical vulnerability",
    "Risk ranking"
   ],
   "actions": [
    "Maintain patch status reporting for all in-scope systems.",
    "Install critical patches within one month of release.",
    "Replace, upgrade or protect systems that are end-of-life or cannot be patched."
   ],
   "risk": "High",
   "urgency": "Immediate",
   "justification": "Most breaches exploit known vulnerabilities for which a patch already existed.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 6.3.3 (p. 148): \"All system components are protected from known vulnerabilities by installing applicable security patches/updates as follows: • Patches/updates for critical vulnerabilities (identified according to the risk ranking process at Requirement 6.3.1) are installed within one month of release. • All other applicable security patches/updates are installed within an appropriate time frame as determined by the entity’s assessment of the criticality of the risk to the environment as identified according to the risk ranking process at Requirement 6.3.1.\"\n\nNIST CSF 2.0 (NIST CSWP 29), PR.PS-02 (p. 20): \"Software is maintained, replaced, and removed commensurate with risk\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 6.3.3",
     "page": "148",
     "quote": "All system components are protected from known vulnerabilities by installing applicable security patches/updates as follows: • Patches/updates for critical vulnerabilities (identified according to the risk ranking process at Requirement 6.3.1) are installed within one month of release. • All other applicable security patches/updates are installed within an appropriate time frame as determined by the entity’s assessment of the criticality of the risk to the environment as identified according to the risk ranking process at Requirement 6.3.1.",
     "raw": "PCI DSS v4.0.1, Requirement 6.3.3 (p. 148): \"All system components are protected from known vulnerabilities by installing applicable security patches/updates as follows: • Patches/updates for critical vulnerabilities (identified according to the risk ranking process at Requirement 6.3.1) are installed within one month of release. • All other applicable security patches/updates are installed within an appropriate time frame as determined by the entity’s assessment of the criticality of the risk to the environment as identified according to the risk ranking process at Requirement 6.3.1.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.PS-02",
     "page": "20",
     "quote": "Software is maintained, replaced, and removed commensurate with risk",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.PS-02 (p. 20): \"Software is maintained, replaced, and removed commensurate with risk\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "يتم تثبيت التحديثات الأمنية الحرجة خلال شهر واحد.",
    "question": "هل يتم تثبيت التحديثات الأمنية الحرجة خلال شهر واحد من صدورها، والتحديثات الأخرى ضمن إطار زمني مبني على المخاطر؟",
    "simple": "هل يتم تثبيت أخطر الإصلاحات الأمنية الصادرة عن مصنّعي البرامج خلال شهر واحد، والإصلاحات الأخرى وفق جدول معقول مبني على المخاطر؟",
    "actions": [
     "إعداد تقارير بحالة التحديثات الأمنية لجميع الأنظمة داخل النطاق.",
     "تثبيت التحديثات الحرجة خلال شهر من إصدارها.",
     "استبدال أو ترقية أو حماية الأنظمة المنتهية الدعم أو التي يتعذر تحديثها."
    ],
    "justification": "معظم الاختراقات تستغل ثغرات معروفة كان لها تحديث متاح بالفعل."
   }
  },
  {
   "id": 26,
   "section": "Vulnerability & Threat Management",
   "tldr": "Internal and external vulnerability scans are run every three months.",
   "standards": [
    "PCI DSS v4.0.1 Req. 11.3.1",
    "PCI DSS v4.0.1 Req. 11.3.2",
    "NIST CSF 2.0 ID.RA-01"
   ],
   "question": "Are internal and external (ASV) vulnerability scans performed at least once every three months, with high-risk/critical findings resolved and rescanned?",
   "simple": "Every three months, does the bank scan its systems for known weaknesses from both inside and outside, fix the serious ones, and scan again to confirm they are fixed?",
   "terms": [
    "Vulnerability scan",
    "Internal / external scan",
    "ASV (Approved Scanning Vendor)",
    "Rescan"
   ],
   "actions": [
    "Run internal and external vulnerability scans at least every three months and keep the reports.",
    "Use an Approved Scanning Vendor (ASV) for external scans.",
    "Fix high and critical findings and rescan to confirm."
   ],
   "risk": "High",
   "urgency": "Within 1–2 weeks",
   "justification": "Regular scanning finds weaknesses before attackers do; gaps in the schedule leave blind spots.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 11.3.1 (p. 266): \"Internal vulnerability scans are performed as follows: • At least once every three months. • Vulnerabilities that are either high-risk or critical (according to the entity’s vulnerability risk rankings defined at Requirement 6.3.1) are resolved. • Rescans are performed that confirm all high-risk and all critical vulnerabilities (as noted above) have been resolved. • Scan tool is kept up to date with latest vulnerability information. • Scans are performed by qualified personnel and organizational independence of the tester exists.\"\n\nPCI DSS v4.0.1, Requirement 11.3.2 (p. 271): \"External vulnerability scans are performed as follows: • At least once every three months. • By a PCI SSC Approved Scanning Vendor (ASV). • Vulnerabilities are resolved and ASV Program Guide requirements for a passing scan are met. • Rescans are performed as needed to confirm that vulnerabilities are resolved per the ASV Program Guide requirements for a passing scan.\"\n\nNIST CSF 2.0 (NIST CSWP 29), ID.RA-01 (p. 18): \"Vulnerabilities in assets are identified, validated, and recorded\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 11.3.1",
     "page": "266",
     "quote": "Internal vulnerability scans are performed as follows: • At least once every three months. • Vulnerabilities that are either high-risk or critical (according to the entity’s vulnerability risk rankings defined at Requirement 6.3.1) are resolved. • Rescans are performed that confirm all high-risk and all critical vulnerabilities (as noted above) have been resolved. • Scan tool is kept up to date with latest vulnerability information. • Scans are performed by qualified personnel and organizational independence of the tester exists.",
     "raw": "PCI DSS v4.0.1, Requirement 11.3.1 (p. 266): \"Internal vulnerability scans are performed as follows: • At least once every three months. • Vulnerabilities that are either high-risk or critical (according to the entity’s vulnerability risk rankings defined at Requirement 6.3.1) are resolved. • Rescans are performed that confirm all high-risk and all critical vulnerabilities (as noted above) have been resolved. • Scan tool is kept up to date with latest vulnerability information. • Scans are performed by qualified personnel and organizational independence of the tester exists.\""
    },
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 11.3.2",
     "page": "271",
     "quote": "External vulnerability scans are performed as follows: • At least once every three months. • By a PCI SSC Approved Scanning Vendor (ASV). • Vulnerabilities are resolved and ASV Program Guide requirements for a passing scan are met. • Rescans are performed as needed to confirm that vulnerabilities are resolved per the ASV Program Guide requirements for a passing scan.",
     "raw": "PCI DSS v4.0.1, Requirement 11.3.2 (p. 271): \"External vulnerability scans are performed as follows: • At least once every three months. • By a PCI SSC Approved Scanning Vendor (ASV). • Vulnerabilities are resolved and ASV Program Guide requirements for a passing scan are met. • Rescans are performed as needed to confirm that vulnerabilities are resolved per the ASV Program Guide requirements for a passing scan.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "ID.RA-01",
     "page": "18",
     "quote": "Vulnerabilities in assets are identified, validated, and recorded",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), ID.RA-01 (p. 18): \"Vulnerabilities in assets are identified, validated, and recorded\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "يتم إجراء فحوصات الثغرات الداخلية والخارجية كل ثلاثة أشهر.",
    "question": "هل يتم إجراء فحوصات الثغرات الداخلية والخارجية (عبر ASV) مرة كل ثلاثة أشهر على الأقل، مع معالجة النتائج عالية الخطورة/الحرجة وإعادة الفحص؟",
    "simple": "كل ثلاثة أشهر، هل يفحص البنك أنظمته بحثاً عن نقاط الضعف المعروفة من الداخل والخارج، ويُصلح الخطيرة منها، ثم يعيد الفحص للتأكد من إصلاحها؟",
    "actions": [
     "إجراء فحص الثغرات الداخلي والخارجي كل ثلاثة أشهر على الأقل والاحتفاظ بالتقارير.",
     "الاستعانة بمورد فحص معتمد (ASV) لإجراء الفحوصات الخارجية.",
     "معالجة الملاحظات العالية والحرجة وإعادة الفحص للتأكد."
    ],
    "justification": "الفحص المنتظم يكتشف نقاط الضعف قبل أن يكتشفها المهاجمون؛ والفجوات في الجدول الزمني تترك نقاطاً عمياء."
   }
  },
  {
   "id": 27,
   "section": "Vulnerability & Threat Management",
   "tldr": "Penetration testing follows a defined methodology.",
   "standards": [
    "PCI DSS v4.0.1 Req. 11.4.1"
   ],
   "question": "Is there a documented penetration testing methodology covering the whole CDE perimeter and critical systems, from both inside and outside the network?",
   "simple": "Does the bank have a written plan for how hired ethical hackers test its defenses, covering attacks both from the internet and from inside the bank?",
   "terms": [
    "Penetration testing methodology",
    "Penetration test",
    "Perimeter",
    "CDE (cardholder data environment)"
   ],
   "actions": [
    "Document a penetration testing methodology.",
    "Cover internal, external, network and application layers in testing.",
    "Remediate the findings from each test and track them to closure."
   ],
   "risk": "Medium",
   "urgency": "Within 1–3 months",
   "justification": "Penetration tests show whether controls actually stop a real attacker, not just whether they exist on paper.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 11.4.1 (p. 274): \"A penetration testing methodology is defined, documented, and implemented by the entity, and includes: • Industry-accepted penetration testing approaches. • Coverage for the entire CDE perimeter and critical systems. • Testing from both inside and outside the network. • Testing to validate any segmentation and scope-reduction controls. • Application-layer penetration testing to identify, at a minimum, the vulnerabilities listed in Requirement 6.2.4. • Network-layer penetration tests that encompass all components that support network functions as well as operating systems. • Review and consideration of threats and vulnerabilities experienced in the last 12 months. • Documented approach to assessing and addressing the risk posed by exploitable vulnerabilities and security weaknesses found during penetration testing. • Retention of penetration testing results and remediation activities results for at least 12 months.\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 11.4.1",
     "page": "274",
     "quote": "A penetration testing methodology is defined, documented, and implemented by the entity, and includes: • Industry-accepted penetration testing approaches. • Coverage for the entire CDE perimeter and critical systems. • Testing from both inside and outside the network. • Testing to validate any segmentation and scope-reduction controls. • Application-layer penetration testing to identify, at a minimum, the vulnerabilities listed in Requirement 6.2.4. • Network-layer penetration tests that encompass all components that support network functions as well as operating systems. • Review and consideration of threats and vulnerabilities experienced in the last 12 months. • Documented approach to assessing and addressing the risk posed by exploitable vulnerabilities and security weaknesses found during penetration testing. • Retention of penetration testing results and remediation activities results for at least 12 months.",
     "raw": "PCI DSS v4.0.1, Requirement 11.4.1 (p. 274): \"A penetration testing methodology is defined, documented, and implemented by the entity, and includes: • Industry-accepted penetration testing approaches. • Coverage for the entire CDE perimeter and critical systems. • Testing from both inside and outside the network. • Testing to validate any segmentation and scope-reduction controls. • Application-layer penetration testing to identify, at a minimum, the vulnerabilities listed in Requirement 6.2.4. • Network-layer penetration tests that encompass all components that support network functions as well as operating systems. • Review and consideration of threats and vulnerabilities experienced in the last 12 months. • Documented approach to assessing and addressing the risk posed by exploitable vulnerabilities and security weaknesses found during penetration testing. • Retention of penetration testing results and remediation activities results for at least 12 months.\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "اختبار الاختراق يتبع منهجية محددة.",
    "question": "هل توجد منهجية موثقة لاختبار الاختراق تغطي كامل محيط بيئة CDE والأنظمة الحرجة، من داخل الشبكة وخارجها؟",
    "simple": "هل لدى البنك خطة مكتوبة توضح كيف يختبر المخترقون الأخلاقيون المتعاقَد معهم دفاعاته، تغطي الهجمات من الإنترنت ومن داخل البنك؟",
    "actions": [
     "توثيق منهجية لاختبار الاختراق.",
     "شمول الاختبار للطبقات الداخلية والخارجية والشبكية وطبقة التطبيقات.",
     "معالجة نتائج كل اختبار ومتابعتها حتى إغلاقها."
    ],
    "justification": "اختبارات الاختراق تُظهر ما إذا كانت الضوابط توقف مهاجماً حقيقياً فعلاً، وليس فقط ما إذا كانت موجودة على الورق."
   }
  },
  {
   "id": 28,
   "section": "Vulnerability & Threat Management",
   "tldr": "Anti-malware is deployed on systems at risk.",
   "standards": [
    "PCI DSS v4.0.1 Req. 5.2.1",
    "NIST CSF 2.0 DE.CM-09"
   ],
   "question": "Is an anti-malware solution deployed on all system components, except those formally evaluated as not at risk?",
   "simple": "Is antivirus-type protection installed on all systems, and if a system doesn't have it, was there a formal review showing it isn't at risk?",
   "terms": [
    "Malware",
    "Anti-malware",
    "System components"
   ],
   "actions": [
    "Deploy anti-malware on all systems at risk from malware.",
    "Reconcile protected devices with the asset inventory and protect any that are missing.",
    "Periodically evaluate and document the risk for any system without anti-malware."
   ],
   "risk": "High",
   "urgency": "Within 1–2 weeks",
   "justification": "Malware such as ransomware and card-data scrapers is a leading cause of financial-sector breaches.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 5.2.1 (p. 122): \"An anti-malware solution(s) is deployed on all system components, except for those system components identified in periodic evaluations per Requirement 5.2.3 that concludes the system components are not at risk from malware.\"\n\nNIST CSF 2.0 (NIST CSWP 29), DE.CM-09 (p. 21): \"Computing hardware and software, runtime environments, and their data are monitored to find potentially adverse events\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 5.2.1",
     "page": "122",
     "quote": "An anti-malware solution(s) is deployed on all system components, except for those system components identified in periodic evaluations per Requirement 5.2.3 that concludes the system components are not at risk from malware.",
     "raw": "PCI DSS v4.0.1, Requirement 5.2.1 (p. 122): \"An anti-malware solution(s) is deployed on all system components, except for those system components identified in periodic evaluations per Requirement 5.2.3 that concludes the system components are not at risk from malware.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "DE.CM-09",
     "page": "21",
     "quote": "Computing hardware and software, runtime environments, and their data are monitored to find potentially adverse events",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), DE.CM-09 (p. 21): \"Computing hardware and software, runtime environments, and their data are monitored to find potentially adverse events\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "برامج مكافحة البرمجيات الخبيثة مثبتة على الأنظمة المعرضة للخطر.",
    "question": "هل تم تثبيت حل لمكافحة البرمجيات الخبيثة على جميع مكونات النظام، باستثناء تلك التي تم تقييمها رسمياً بأنها غير معرضة للخطر؟",
    "simple": "هل توجد حماية من نوع مضاد الفيروسات على جميع الأنظمة، وإذا كان نظام ما لا يملكها، فهل تمت مراجعة رسمية تثبت أنه غير معرض للخطر؟",
    "actions": [
     "تثبيت برامج مكافحة البرمجيات الخبيثة على جميع الأنظمة المعرضة لخطرها.",
     "مطابقة الأجهزة المحمية مع جرد الأصول وحماية الأجهزة غير المشمولة.",
     "تقييم وتوثيق مخاطر أي نظام بلا برنامج مكافحة بشكل دوري."
    ],
    "justification": "البرمجيات الخبيثة مثل برامج الفدية وبرامج سرقة بيانات البطاقات سبب رئيسي لحوادث الاختراق في القطاع المالي."
   }
  },
  {
   "id": 29,
   "section": "Vulnerability & Threat Management",
   "tldr": "Public-facing web apps are protected by an automated solution (e.g., WAF).",
   "standards": [
    "PCI DSS v4.0.1 Req. 6.4.2"
   ],
   "question": "Is an automated technical solution (such as a web application firewall) in front of public-facing web applications, actively running, logging, and blocking or alerting on attacks?",
   "simple": "Is there a protective filter in front of the bank's public websites that automatically spots and blocks web attacks, and is it switched on and keeping records?",
   "terms": [
    "Public-facing web application",
    "WAF (web application firewall)",
    "Logging"
   ],
   "actions": [
    "Identify all public-facing web applications (online banking, payment pages).",
    "Protect each one with a WAF or equivalent automated solution.",
    "Set the solution to block attacks, or investigate its alerts immediately."
   ],
   "risk": "High",
   "urgency": "Within 1–2 weeks",
   "justification": "Online banking and payment websites face constant automated attacks from the internet.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 6.4.2 (p. 152): \"For public-facing web applications, an automated technical solution is deployed that continually detects and prevents web-based attacks, with at least the following: • Is installed in front of public-facing web applications and is configured to detect and prevent web-based attacks. • Actively running and up to date as applicable. • Generating audit logs. • Configured to either block web-based attacks or generate an alert that is immediately investigated.\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 6.4.2",
     "page": "152",
     "quote": "For public-facing web applications, an automated technical solution is deployed that continually detects and prevents web-based attacks, with at least the following: • Is installed in front of public-facing web applications and is configured to detect and prevent web-based attacks. • Actively running and up to date as applicable. • Generating audit logs. • Configured to either block web-based attacks or generate an alert that is immediately investigated.",
     "raw": "PCI DSS v4.0.1, Requirement 6.4.2 (p. 152): \"For public-facing web applications, an automated technical solution is deployed that continually detects and prevents web-based attacks, with at least the following: • Is installed in front of public-facing web applications and is configured to detect and prevent web-based attacks. • Actively running and up to date as applicable. • Generating audit logs. • Configured to either block web-based attacks or generate an alert that is immediately investigated.\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "تطبيقات الويب العامة محمية بحل آلي (مثل WAF).",
    "question": "هل يوجد حل تقني آلي (مثل جدار حماية تطبيقات الويب) أمام تطبيقات الويب العامة، يعمل بشكل فعّال ويسجّل الأحداث ويمنع الهجمات أو ينبّه إليها؟",
    "simple": "هل يوجد مرشِّح حماية أمام مواقع البنك العامة يكتشف هجمات الويب ويمنعها تلقائياً، وهل هو مُفعَّل ويحتفظ بسجلات؟",
    "actions": [
     "حصر جميع تطبيقات الويب المتاحة للعموم (الخدمات المصرفية عبر الإنترنت، صفحات الدفع).",
     "حماية كل تطبيق بجدار حماية تطبيقات الويب (WAF) أو حل آلي مماثل.",
     "ضبط الحل على حظر الهجمات، أو التحقيق في تنبيهاته فورًا."
    ],
    "justification": "مواقع الخدمات المصرفية عبر الإنترنت ومواقع الدفع تواجه هجمات آلية مستمرة من الإنترنت."
   }
  },
  {
   "id": 30,
   "section": "Vulnerability & Threat Management",
   "tldr": "Payment page scripts are authorized and integrity-checked.",
   "standards": [
    "PCI DSS v4.0.1 Req. 6.4.3"
   ],
   "question": "Are all scripts loaded on payment pages authorized, integrity-checked, and listed in an inventory with justification?",
   "simple": "On the web pages where customers type in their card details, is every piece of code running on the page approved, checked for tampering, and listed with a reason for being there?",
   "terms": [
    "Script",
    "Payment page",
    "Integrity check",
    "Inventory"
   ],
   "actions": [
    "Maintain an inventory of all scripts on payment pages.",
    "Authorize each script and document its business justification.",
    "Assure script integrity (e.g., Subresource Integrity, Content Security Policy)."
   ],
   "risk": "High",
   "urgency": "Within 1–2 weeks",
   "justification": "Malicious scripts injected into payment pages (\"e-skimming\") steal card details as customers type them.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 6.4.3 (p. 153): \"All payment page scripts that are loaded and executed in the consumer’s browser are managed as follows: • A method is implemented to confirm that each script is authorized. • A method is implemented to assure the integrity of each script. • An inventory of all scripts is maintained with written business or technical justification as to why each is necessary.\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 6.4.3",
     "page": "153",
     "quote": "All payment page scripts that are loaded and executed in the consumer’s browser are managed as follows: • A method is implemented to confirm that each script is authorized. • A method is implemented to assure the integrity of each script. • An inventory of all scripts is maintained with written business or technical justification as to why each is necessary.",
     "raw": "PCI DSS v4.0.1, Requirement 6.4.3 (p. 153): \"All payment page scripts that are loaded and executed in the consumer’s browser are managed as follows: • A method is implemented to confirm that each script is authorized. • A method is implemented to assure the integrity of each script. • An inventory of all scripts is maintained with written business or technical justification as to why each is necessary.\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "البرامج النصية في صفحات الدفع معتمدة ويتم التحقق من سلامتها.",
    "question": "هل جميع البرامج النصية التي يتم تحميلها في صفحات الدفع معتمدة، ويتم التحقق من سلامتها، ومدرجة في قائمة جرد مع مبرر لوجودها؟",
    "simple": "في صفحات الويب التي يُدخل فيها العملاء بيانات بطاقاتهم، هل كل جزء من الكود يعمل في الصفحة معتمد، ويتم فحصه للتأكد من عدم التلاعب به، ومدرج في قائمة مع سبب وجوده؟",
    "actions": [
     "الاحتفاظ بجرد لجميع البرامج النصية في صفحات الدفع.",
     "اعتماد كل برنامج نصي وتوثيق مبرر العمل له.",
     "ضمان سلامة البرامج النصية (مثل Subresource Integrity وContent Security Policy)."
    ],
    "justification": "البرامج النصية الخبيثة التي يتم حقنها في صفحات الدفع (\"السرقة الإلكترونية للبطاقات\") تسرق بيانات البطاقات أثناء كتابة العملاء لها."
   }
  },
  {
   "id": 31,
   "section": "Data Protection & Encryption",
   "tldr": "Card data is kept only as long as needed.",
   "standards": [
    "PCI DSS v4.0.1 Req. 3.2.1",
    "NIST CSF 2.0 ID.AM-07"
   ],
   "question": "Is stored account data kept to a minimum through data retention and disposal policies that cover all locations where it is stored?",
   "simple": "Does the bank keep card data only as long as it really needs it, and delete it securely afterwards, wherever it is stored?",
   "terms": [
    "Account data",
    "Data retention policy",
    "Secure disposal"
   ],
   "actions": [
    "Establish a data retention and disposal policy.",
    "Identify and record all locations where card data is stored.",
    "Securely delete card data that has passed its retention period."
   ],
   "risk": "Medium",
   "urgency": "Within 1–3 months",
   "justification": "Data that is not stored cannot be stolen; old data increases the impact of any breach.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 3.2.1 (p. 77): \"Account data storage is kept to a minimum through implementation of data retention and disposal policies, procedures, and processes that include at least the following: • Coverage for all locations of stored account data. • Coverage for any sensitive authentication data (SAD) stored prior to completion of authorization. This bullet is a best practice until its effective date; refer to Applicability Notes below for details. • Limiting data storage amount and retention time to that which is required for legal or regulatory, and/or business requirements. • Specific retention requirements for stored account data that defines length of retention period and includes a documented business justification. • Processes for secure deletion or rendering account data unrecoverable when no longer needed per the retention policy. • A process for verifying, at least once every three months, that stored account data exceeding the defined retention period has been securely deleted or rendered unrecoverable.\"\n\nNIST CSF 2.0 (NIST CSWP 29), ID.AM-07 (p. 18): \"Inventories of data and corresponding metadata for designated data types are maintained\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 3.2.1",
     "page": "77",
     "quote": "Account data storage is kept to a minimum through implementation of data retention and disposal policies, procedures, and processes that include at least the following: • Coverage for all locations of stored account data. • Coverage for any sensitive authentication data (SAD) stored prior to completion of authorization. This bullet is a best practice until its effective date; refer to Applicability Notes below for details. • Limiting data storage amount and retention time to that which is required for legal or regulatory, and/or business requirements. • Specific retention requirements for stored account data that defines length of retention period and includes a documented business justification. • Processes for secure deletion or rendering account data unrecoverable when no longer needed per the retention policy. • A process for verifying, at least once every three months, that stored account data exceeding the defined retention period has been securely deleted or rendered unrecoverable.",
     "raw": "PCI DSS v4.0.1, Requirement 3.2.1 (p. 77): \"Account data storage is kept to a minimum through implementation of data retention and disposal policies, procedures, and processes that include at least the following: • Coverage for all locations of stored account data. • Coverage for any sensitive authentication data (SAD) stored prior to completion of authorization. This bullet is a best practice until its effective date; refer to Applicability Notes below for details. • Limiting data storage amount and retention time to that which is required for legal or regulatory, and/or business requirements. • Specific retention requirements for stored account data that defines length of retention period and includes a documented business justification. • Processes for secure deletion or rendering account data unrecoverable when no longer needed per the retention policy. • A process for verifying, at least once every three months, that stored account data exceeding the defined retention period has been securely deleted or rendered unrecoverable.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "ID.AM-07",
     "page": "18",
     "quote": "Inventories of data and corresponding metadata for designated data types are maintained",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), ID.AM-07 (p. 18): \"Inventories of data and corresponding metadata for designated data types are maintained\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "لا يتم الاحتفاظ ببيانات البطاقات إلا للمدة اللازمة.",
    "question": "هل يتم الحد من بيانات الحسابات المخزنة إلى أدنى حد من خلال سياسات للاحتفاظ بالبيانات والتخلص منها تغطي جميع الأماكن التي تُخزَّن فيها؟",
    "simple": "هل يحتفظ البنك ببيانات البطاقات فقط طالما كان يحتاجها فعلاً، ثم يحذفها بشكل آمن بعد ذلك، أينما كانت مخزنة؟",
    "actions": [
     "وضع سياسة للاحتفاظ بالبيانات وإتلافها.",
     "تحديد وتسجيل جميع مواقع تخزين بيانات البطاقات.",
     "حذف بيانات البطاقات التي تجاوزت مدة الاحتفاظ بشكل آمن."
    ],
    "justification": "البيانات غير المخزنة لا يمكن سرقتها؛ والبيانات القديمة تزيد من أثر أي اختراق."
   }
  },
  {
   "id": 32,
   "section": "Data Protection & Encryption",
   "tldr": "Sensitive authentication data is never stored after authorization.",
   "standards": [
    "PCI DSS v4.0.1 Req. 3.3.1"
   ],
   "question": "Is sensitive authentication data (full track data, CVV, PINs) not stored after authorization, even if encrypted?",
   "simple": "After a payment is approved, does the bank make sure it never keeps the extra-secret card details (like the security code or the PIN), not even in encrypted form?",
   "terms": [
    "SAD (sensitive authentication data)",
    "Authorization",
    "Track data",
    "CVV",
    "PIN",
    "Encryption"
   ],
   "actions": [
    "Map the data flows of authorization processes to find where sensitive authentication data is handled.",
    "Remove any CVV or track data stored in databases and logs after authorization.",
    "Make sensitive authentication data unrecoverable once authorization is complete."
   ],
   "risk": "High",
   "urgency": "Immediate",
   "justification": "Storing CVV or track data lets criminals create counterfeit cards and is strictly prohibited.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 3.3.1 (p. 79): \"SAD is not stored after authorization, even if encrypted. All sensitive authentication data received is rendered unrecoverable upon completion of the authorization process.\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 3.3.1",
     "page": "79",
     "quote": "SAD is not stored after authorization, even if encrypted. All sensitive authentication data received is rendered unrecoverable upon completion of the authorization process.",
     "raw": "PCI DSS v4.0.1, Requirement 3.3.1 (p. 79): \"SAD is not stored after authorization, even if encrypted. All sensitive authentication data received is rendered unrecoverable upon completion of the authorization process.\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "لا يتم أبداً تخزين بيانات المصادقة الحساسة بعد التفويض.",
    "question": "هل يتم التأكد من عدم تخزين بيانات المصادقة الحساسة (بيانات الشريط الكاملة، رمز CVV، الرقم السري PIN) بعد التفويض، حتى لو كانت مشفرة؟",
    "simple": "بعد الموافقة على عملية الدفع، هل يتأكد البنك من أنه لا يحتفظ أبداً بالبيانات شديدة السرية للبطاقة (مثل رمز الأمان أو الرقم السري)، ولا حتى بشكل مشفر؟",
    "actions": [
     "رسم تدفقات البيانات في عمليات التفويض لتحديد مواضع معالجة بيانات المصادقة الحساسة.",
     "إزالة أي رموز CVV أو بيانات مسار مخزنة في قواعد البيانات والسجلات بعد التفويض.",
     "جعل بيانات المصادقة الحساسة غير قابلة للاسترجاع بعد اكتمال التفويض."
    ],
    "justification": "تخزين رمز CVV أو بيانات الشريط يتيح للمجرمين صنع بطاقات مزورة، وهو محظور تماماً."
   }
  },
  {
   "id": 33,
   "section": "Data Protection & Encryption",
   "tldr": "Card numbers are masked when displayed.",
   "standards": [
    "PCI DSS v4.0.1 Req. 3.4.1"
   ],
   "question": "Is the card number (PAN) masked when displayed, so that only staff with a business need can see more than the BIN and last four digits?",
   "simple": "When card numbers appear on screens or reports, are they partly hidden, showing at most the first six and last four digits, unless an employee really needs to see more?",
   "terms": [
    "PAN (primary account number)",
    "Masking",
    "BIN (bank identification number)"
   ],
   "actions": [
    "Mask card numbers on customer service and back-office screens.",
    "Restrict full PAN visibility to specific authorized roles.",
    "Document the business need for each role with full PAN access."
   ],
   "risk": "Medium",
   "urgency": "Within 1–2 weeks",
   "justification": "Masking limits insider exposure and casual viewing of full card numbers.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 3.4.1 (p. 87): \"PAN is masked when displayed (the BIN and last four digits are the maximum number of digits to be displayed), such that only personnel with a legitimate business need can see more than the BIN and last four digits of the PAN.\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 3.4.1",
     "page": "87",
     "quote": "PAN is masked when displayed (the BIN and last four digits are the maximum number of digits to be displayed), such that only personnel with a legitimate business need can see more than the BIN and last four digits of the PAN.",
     "raw": "PCI DSS v4.0.1, Requirement 3.4.1 (p. 87): \"PAN is masked when displayed (the BIN and last four digits are the maximum number of digits to be displayed), such that only personnel with a legitimate business need can see more than the BIN and last four digits of the PAN.\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "أرقام البطاقات تُخفى جزئياً عند عرضها.",
    "question": "هل يتم إخفاء رقم البطاقة (PAN) جزئياً عند عرضه، بحيث لا يرى أكثر من رقم BIN وآخر أربعة أرقام إلا الموظفون الذين لديهم حاجة عمل؟",
    "simple": "عندما تظهر أرقام البطاقات على الشاشات أو في التقارير، هل يتم إخفاء جزء منها بحيث لا يظهر أكثر من أول ستة أرقام وآخر أربعة، ما لم يكن الموظف بحاجة فعلية لرؤية المزيد؟",
    "actions": [
     "إخفاء أرقام البطاقات في شاشات خدمة العملاء والأنظمة الإدارية.",
     "قصر عرض رقم البطاقة الكامل على أدوار محددة ومصرح لها.",
     "توثيق حاجة العمل لكل دور يطّلع على رقم البطاقة الكامل."
    ],
    "justification": "الإخفاء الجزئي يحدّ من تعرض البيانات للموظفين الداخليين ومن الاطلاع العَرَضي على أرقام البطاقات الكاملة."
   }
  },
  {
   "id": 34,
   "section": "Data Protection & Encryption",
   "tldr": "Stored card numbers are unreadable.",
   "standards": [
    "PCI DSS v4.0.1 Req. 3.5.1",
    "NIST CSF 2.0 PR.DS-01"
   ],
   "question": "Is the PAN rendered unreadable wherever it is stored, using strong hashing, truncation, tokens, or strong encryption?",
   "simple": "Wherever card numbers are saved, are they scrambled, shortened or replaced, so that a thief who steals the data couldn't read them?",
   "terms": [
    "PAN (primary account number)",
    "Rendered unreadable",
    "Hashing",
    "Truncation",
    "Tokenization",
    "Encryption"
   ],
   "actions": [
    "Identify all databases and files that store PAN.",
    "Render stored PAN unreadable wherever it is kept.",
    "Prevent hashed and truncated versions from being combined to rebuild the PAN."
   ],
   "risk": "High",
   "urgency": "Immediate",
   "justification": "If a database is stolen, readable card numbers mean immediate fraud and regulatory penalties.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 3.5.1 (p. 90): \"PAN is rendered unreadable anywhere it is stored by using any of the following approaches: • One-way hashes based on strong cryptography of the entire PAN. • Truncation (hashing cannot be used to replace the truncated segment of PAN). – If hashed and truncated versions of the same PAN, or different truncation formats of the same PAN, are present in an environment, additional controls are in place such that the different versions cannot be correlated to reconstruct the original PAN. • Index tokens. • Strong cryptography with associated key-management processes and procedures.\"\n\nNIST CSF 2.0 (NIST CSWP 29), PR.DS-01 (p. 20): \"The confidentiality, integrity, and availability of data-at-rest are protected\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 3.5.1",
     "page": "90",
     "quote": "PAN is rendered unreadable anywhere it is stored by using any of the following approaches: • One-way hashes based on strong cryptography of the entire PAN. • Truncation (hashing cannot be used to replace the truncated segment of PAN). – If hashed and truncated versions of the same PAN, or different truncation formats of the same PAN, are present in an environment, additional controls are in place such that the different versions cannot be correlated to reconstruct the original PAN. • Index tokens. • Strong cryptography with associated key-management processes and procedures.",
     "raw": "PCI DSS v4.0.1, Requirement 3.5.1 (p. 90): \"PAN is rendered unreadable anywhere it is stored by using any of the following approaches: • One-way hashes based on strong cryptography of the entire PAN. • Truncation (hashing cannot be used to replace the truncated segment of PAN). – If hashed and truncated versions of the same PAN, or different truncation formats of the same PAN, are present in an environment, additional controls are in place such that the different versions cannot be correlated to reconstruct the original PAN. • Index tokens. • Strong cryptography with associated key-management processes and procedures.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.DS-01",
     "page": "20",
     "quote": "The confidentiality, integrity, and availability of data-at-rest are protected",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.DS-01 (p. 20): \"The confidentiality, integrity, and availability of data-at-rest are protected\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "أرقام البطاقات المخزنة غير قابلة للقراءة.",
    "question": "هل يتم جعل رقم PAN غير قابل للقراءة أينما تم تخزينه، باستخدام التجزئة القوية أو الاقتطاع أو الرموز البديلة أو التشفير القوي؟",
    "simple": "أينما تم حفظ أرقام البطاقات، هل يتم تشفيرها أو اقتطاعها أو استبدالها، بحيث لا يستطيع اللص الذي يسرق البيانات قراءتها؟",
    "actions": [
     "حصر جميع قواعد البيانات والملفات التي تخزن أرقام البطاقات.",
     "جعل أرقام البطاقات المخزنة غير قابلة للقراءة أينما وجدت.",
     "منع الجمع بين النسخ المجزأة (Hash) والمبتورة لإعادة بناء رقم البطاقة."
    ],
    "justification": "إذا سُرقت قاعدة بيانات، فإن أرقام البطاقات المقروءة تعني احتيالاً فورياً وعقوبات تنظيمية."
   }
  },
  {
   "id": 35,
   "section": "Data Protection & Encryption",
   "tldr": "Encryption keys are protected.",
   "standards": [
    "PCI DSS v4.0.1 Req. 3.6.1",
    "NIST CSF 2.0 PR.DS-01"
   ],
   "question": "Are procedures in place to protect cryptographic keys, with access restricted to the fewest custodians necessary and keys stored securely?",
   "simple": "Are the secret keys used to lock card data kept safe, stored securely, and accessible only to as few trusted people as possible?",
   "terms": [
    "Cryptographic key",
    "Key custodian"
   ],
   "actions": [
    "Document and follow key management procedures.",
    "Limit key access to a minimum number of named key custodians.",
    "Store keys securely and separately from the data they protect (e.g., in an HSM)."
   ],
   "risk": "High",
   "urgency": "Within 1–2 weeks",
   "justification": "Encryption is useless if attackers can get the keys.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 3.6.1 (p. 96): \"Procedures are defined and implemented to protect cryptographic keys used to protect stored account data against disclosure and misuse that include: • Access to keys is restricted to the fewest number of custodians necessary. • Key-encrypting keys are at least as strong as the data-encrypting keys they protect. • Key-encrypting keys are stored separately from data-encrypting keys. • Keys are stored securely in the fewest possible locations and forms.\"\n\nNIST CSF 2.0 (NIST CSWP 29), PR.DS-01 (p. 20): \"The confidentiality, integrity, and availability of data-at-rest are protected\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 3.6.1",
     "page": "96",
     "quote": "Procedures are defined and implemented to protect cryptographic keys used to protect stored account data against disclosure and misuse that include: • Access to keys is restricted to the fewest number of custodians necessary. • Key-encrypting keys are at least as strong as the data-encrypting keys they protect. • Key-encrypting keys are stored separately from data-encrypting keys. • Keys are stored securely in the fewest possible locations and forms.",
     "raw": "PCI DSS v4.0.1, Requirement 3.6.1 (p. 96): \"Procedures are defined and implemented to protect cryptographic keys used to protect stored account data against disclosure and misuse that include: • Access to keys is restricted to the fewest number of custodians necessary. • Key-encrypting keys are at least as strong as the data-encrypting keys they protect. • Key-encrypting keys are stored separately from data-encrypting keys. • Keys are stored securely in the fewest possible locations and forms.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.DS-01",
     "page": "20",
     "quote": "The confidentiality, integrity, and availability of data-at-rest are protected",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.DS-01 (p. 20): \"The confidentiality, integrity, and availability of data-at-rest are protected\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "مفاتيح التشفير محمية.",
    "question": "هل توجد إجراءات لحماية مفاتيح التشفير، مع حصر الوصول إليها في أقل عدد ممكن من الأمناء وتخزين المفاتيح بشكل آمن؟",
    "simple": "هل المفاتيح السرية المستخدمة لحماية بيانات البطاقات محفوظة بأمان، ومخزنة بشكل آمن، ولا يمكن الوصول إليها إلا لأقل عدد ممكن من الأشخاص الموثوقين؟",
    "actions": [
     "توثيق إجراءات إدارة المفاتيح والالتزام بها.",
     "قصر الوصول إلى المفاتيح على أقل عدد ممكن من أمناء المفاتيح المحددين بالاسم.",
     "تخزين المفاتيح بأمان وبشكل منفصل عن البيانات التي تحميها (مثلًا في وحدة HSM)."
    ],
    "justification": "التشفير بلا فائدة إذا تمكن المهاجمون من الحصول على المفاتيح."
   }
  },
  {
   "id": 36,
   "section": "Data Protection & Encryption",
   "tldr": "Card data is encrypted when sent over public networks.",
   "standards": [
    "PCI DSS v4.0.1 Req. 4.2.1",
    "NIST CSF 2.0 PR.DS-02"
   ],
   "question": "Is strong cryptography used to protect card numbers sent over open, public networks, with only trusted keys and valid certificates accepted?",
   "simple": "When card numbers travel over the internet or other public networks, are they sent through a secure, encrypted connection that only accepts trusted, valid certificates?",
   "terms": [
    "Strong cryptography",
    "Open, public network",
    "Certificate",
    "TLS"
   ],
   "actions": [
    "Identify all points where card data is transmitted over public networks.",
    "Use strong TLS versions and cipher settings and disable weak ones.",
    "Keep certificates valid and renew them before they expire."
   ],
   "risk": "High",
   "urgency": "Within 1–2 weeks",
   "justification": "Unencrypted or weakly encrypted transmissions can be intercepted.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 4.2.1 (p. 113): \"Strong cryptography and security protocols are implemented as follows to safeguard PAN during transmission over open, public networks: • Only trusted keys and certificates are accepted. • Certificates used to safeguard PAN during transmission over open, public networks are confirmed as valid and are not expired or revoked. This bullet is a best practice until its effective date; refer to applicability notes below for details. • The protocol in use supports only secure versions or configurations and does not support fallback to, or use of insecure versions, algorithms, key sizes, or implementations. • The encryption strength is appropriate for the encryption methodology in use.\"\n\nNIST CSF 2.0 (NIST CSWP 29), PR.DS-02 (p. 20): \"The confidentiality, integrity, and availability of data-in-transit are protected\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 4.2.1",
     "page": "113",
     "quote": "Strong cryptography and security protocols are implemented as follows to safeguard PAN during transmission over open, public networks: • Only trusted keys and certificates are accepted. • Certificates used to safeguard PAN during transmission over open, public networks are confirmed as valid and are not expired or revoked. This bullet is a best practice until its effective date; refer to applicability notes below for details. • The protocol in use supports only secure versions or configurations and does not support fallback to, or use of insecure versions, algorithms, key sizes, or implementations. • The encryption strength is appropriate for the encryption methodology in use.",
     "raw": "PCI DSS v4.0.1, Requirement 4.2.1 (p. 113): \"Strong cryptography and security protocols are implemented as follows to safeguard PAN during transmission over open, public networks: • Only trusted keys and certificates are accepted. • Certificates used to safeguard PAN during transmission over open, public networks are confirmed as valid and are not expired or revoked. This bullet is a best practice until its effective date; refer to applicability notes below for details. • The protocol in use supports only secure versions or configurations and does not support fallback to, or use of insecure versions, algorithms, key sizes, or implementations. • The encryption strength is appropriate for the encryption methodology in use.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.DS-02",
     "page": "20",
     "quote": "The confidentiality, integrity, and availability of data-in-transit are protected",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.DS-02 (p. 20): \"The confidentiality, integrity, and availability of data-in-transit are protected\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "بيانات البطاقات مشفرة عند إرسالها عبر الشبكات العامة.",
    "question": "هل يُستخدم تشفير قوي لحماية أرقام البطاقات المرسلة عبر الشبكات العامة المفتوحة، مع قبول المفاتيح الموثوقة والشهادات الصالحة فقط؟",
    "simple": "عندما تنتقل أرقام البطاقات عبر الإنترنت أو الشبكات العامة الأخرى، هل يتم إرسالها عبر اتصال آمن ومشفر لا يقبل إلا شهادات موثوقة وصالحة؟",
    "actions": [
     "تحديد جميع النقاط التي تُرسل فيها بيانات البطاقات عبر الشبكات العامة.",
     "استخدام إصدارات وإعدادات تشفير قوية لبروتوكول TLS وتعطيل الضعيفة.",
     "الحفاظ على صلاحية الشهادات وتجديدها قبل انتهائها."
    ],
    "justification": "عمليات الإرسال غير المشفرة أو ضعيفة التشفير يمكن اعتراضها."
   }
  },
  {
   "id": 37,
   "section": "Logging & Monitoring",
   "tldr": "Audit logs are enabled for all systems, including admin actions.",
   "standards": [
    "PCI DSS v4.0.1 Req. 10.2.1",
    "PCI DSS v4.0.1 Req. 10.2.1.2",
    "NIST CSF 2.0 PR.PS-04"
   ],
   "question": "Are audit logs enabled for all system components and cardholder data, capturing all actions by administrators?",
   "simple": "Do all systems keep a record of who did what and when, especially every action taken by IT administrators?",
   "terms": [
    "Audit log",
    "System components",
    "Administrator"
   ],
   "actions": [
    "Enable audit logging on all servers, databases and applications.",
    "Log all administrator actions.",
    "Send logs to a central log system (SIEM)."
   ],
   "risk": "High",
   "urgency": "Within 1–2 weeks",
   "justification": "Without logs, attacks cannot be detected or investigated.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 10.2.1 (p. 239): \"Audit logs are enabled and active for all system components and cardholder data.\"\n\nPCI DSS v4.0.1, Requirement 10.2.1.2 (p. 240): \"Audit logs capture all actions taken by any individual with administrative access, including any interactive use of application or system accounts.\"\n\nNIST CSF 2.0 (NIST CSWP 29), PR.PS-04 (p. 20): \"Log records are generated and made available for continuous monitoring\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 10.2.1",
     "page": "239",
     "quote": "Audit logs are enabled and active for all system components and cardholder data.",
     "raw": "PCI DSS v4.0.1, Requirement 10.2.1 (p. 239): \"Audit logs are enabled and active for all system components and cardholder data.\""
    },
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 10.2.1.2",
     "page": "240",
     "quote": "Audit logs capture all actions taken by any individual with administrative access, including any interactive use of application or system accounts.",
     "raw": "PCI DSS v4.0.1, Requirement 10.2.1.2 (p. 240): \"Audit logs capture all actions taken by any individual with administrative access, including any interactive use of application or system accounts.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.PS-04",
     "page": "20",
     "quote": "Log records are generated and made available for continuous monitoring",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.PS-04 (p. 20): \"Log records are generated and made available for continuous monitoring\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "سجلات التدقيق مفعّلة لجميع الأنظمة، بما في ذلك إجراءات المسؤولين.",
    "question": "هل سجلات التدقيق مفعّلة لجميع مكونات النظام وبيانات حاملي البطاقات، وتسجّل جميع الإجراءات التي يقوم بها المسؤولون؟",
    "simple": "هل تحتفظ جميع الأنظمة بسجل يوضح من فعل ماذا ومتى، وخاصة كل إجراء يقوم به مسؤولو تقنية المعلومات؟",
    "actions": [
     "تفعيل سجلات التدقيق في جميع الخوادم وقواعد البيانات والتطبيقات.",
     "تسجيل جميع إجراءات المسؤولين.",
     "إرسال السجلات إلى نظام سجلات مركزي (SIEM)."
    ],
    "justification": "بدون سجلات لا يمكن اكتشاف الهجمات أو التحقيق فيها."
   }
  },
  {
   "id": 38,
   "section": "Logging & Monitoring",
   "tldr": "Logs are reviewed daily, with automated tools.",
   "standards": [
    "PCI DSS v4.0.1 Req. 10.4.1",
    "PCI DSS v4.0.1 Req. 10.4.1.1",
    "NIST CSF 2.0 DE.AE-02"
   ],
   "question": "Are security event logs and logs from critical systems reviewed at least once daily, using automated mechanisms?",
   "simple": "Are the security records checked every day for suspicious activity, with tools that do most of the checking automatically?",
   "terms": [
    "Security event",
    "Audit log",
    "Automated mechanism",
    "SIEM"
   ],
   "actions": [
    "Set up automated log monitoring (SIEM rules, SOC).",
    "Review logs daily and keep evidence of the reviews.",
    "Investigate and follow up on all alerts and anomalies."
   ],
   "risk": "High",
   "urgency": "Within 1–2 weeks",
   "justification": "Logs that nobody reviews do not stop attacks; fast review shortens attacker dwell time.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 10.4.1 (p. 247): \"The following audit logs are reviewed at least once daily: • All security events. • Logs of all system components that store, process, or transmit CHD and/or SAD. • Logs of all critical system components. • Logs of all servers and system components that perform security functions (for example, network security controls, intrusion-detection systems/intrusion-prevention systems (IDS/IPS), authentication servers).\"\n\nPCI DSS v4.0.1, Requirement 10.4.1.1 (p. 248): \"Automated mechanisms are used to perform audit log reviews.\"\n\nNIST CSF 2.0 (NIST CSWP 29), DE.AE-02 (p. 21): \"Potentially adverse events are analyzed to better understand associated activities\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 10.4.1",
     "page": "247",
     "quote": "The following audit logs are reviewed at least once daily: • All security events. • Logs of all system components that store, process, or transmit CHD and/or SAD. • Logs of all critical system components. • Logs of all servers and system components that perform security functions (for example, network security controls, intrusion-detection systems/intrusion-prevention systems (IDS/IPS), authentication servers).",
     "raw": "PCI DSS v4.0.1, Requirement 10.4.1 (p. 247): \"The following audit logs are reviewed at least once daily: • All security events. • Logs of all system components that store, process, or transmit CHD and/or SAD. • Logs of all critical system components. • Logs of all servers and system components that perform security functions (for example, network security controls, intrusion-detection systems/intrusion-prevention systems (IDS/IPS), authentication servers).\""
    },
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 10.4.1.1",
     "page": "248",
     "quote": "Automated mechanisms are used to perform audit log reviews.",
     "raw": "PCI DSS v4.0.1, Requirement 10.4.1.1 (p. 248): \"Automated mechanisms are used to perform audit log reviews.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "DE.AE-02",
     "page": "21",
     "quote": "Potentially adverse events are analyzed to better understand associated activities",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), DE.AE-02 (p. 21): \"Potentially adverse events are analyzed to better understand associated activities\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "تتم مراجعة السجلات يومياً باستخدام أدوات آلية.",
    "question": "هل تتم مراجعة سجلات الأحداث الأمنية وسجلات الأنظمة الحرجة مرة يومياً على الأقل باستخدام آليات آلية؟",
    "simple": "هل يتم فحص السجلات الأمنية يومياً بحثاً عن نشاط مريب، مع أدوات تقوم بمعظم الفحص تلقائياً؟",
    "actions": [
     "إعداد مراقبة آلية للسجلات (قواعد SIEM، مركز العمليات الأمنية).",
     "مراجعة السجلات يوميًا والاحتفاظ بما يثبت المراجعة.",
     "التحقيق في جميع التنبيهات والحالات الشاذة ومتابعتها."
    ],
    "justification": "السجلات التي لا يراجعها أحد لا توقف الهجمات؛ والمراجعة السريعة تقلل مدة بقاء المهاجم داخل الأنظمة."
   }
  },
  {
   "id": 39,
   "section": "Logging & Monitoring",
   "tldr": "Logs are protected and kept for 12 months.",
   "standards": [
    "PCI DSS v4.0.1 Req. 10.3.2",
    "PCI DSS v4.0.1 Req. 10.5.1"
   ],
   "question": "Are audit logs protected from modification and kept for at least 12 months, with the last three months immediately available?",
   "simple": "Are the records protected so no one can change or delete them, kept for at least a year, with the last three months available straight away?",
   "terms": [
    "Audit log"
   ],
   "actions": [
    "Restrict who can edit or delete logs and protect them from changes.",
    "Retain logs for at least 12 months, with the last three months immediately available.",
    "Periodically test that older logs can be retrieved."
   ],
   "risk": "Medium",
   "urgency": "Within 1–3 months",
   "justification": "Attackers try to erase their tracks; investigations often need logs from months earlier.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 10.3.2 (p. 245): \"Audit log files are protected to prevent modifications by individuals.\"\n\nPCI DSS v4.0.1, Requirement 10.5.1 (p. 252): \"Retain audit log history for at least 12 months, with at least the most recent three months immediately available for analysis.\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 10.3.2",
     "page": "245",
     "quote": "Audit log files are protected to prevent modifications by individuals.",
     "raw": "PCI DSS v4.0.1, Requirement 10.3.2 (p. 245): \"Audit log files are protected to prevent modifications by individuals.\""
    },
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 10.5.1",
     "page": "252",
     "quote": "Retain audit log history for at least 12 months, with at least the most recent three months immediately available for analysis.",
     "raw": "PCI DSS v4.0.1, Requirement 10.5.1 (p. 252): \"Retain audit log history for at least 12 months, with at least the most recent three months immediately available for analysis.\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "السجلات محمية ويُحتفظ بها لمدة 12 شهراً.",
    "question": "هل سجلات التدقيق محمية من التعديل ويُحتفظ بها لمدة 12 شهراً على الأقل، مع إتاحة آخر ثلاثة أشهر منها فوراً؟",
    "simple": "هل السجلات محمية بحيث لا يستطيع أحد تغييرها أو حذفها، ويُحتفظ بها لمدة سنة على الأقل، مع إتاحة آخر ثلاثة أشهر منها مباشرة؟",
    "actions": [
     "تقييد صلاحية تعديل السجلات أو حذفها وحمايتها من التغيير.",
     "الاحتفاظ بالسجلات لمدة 12 شهرًا على الأقل، مع إتاحة آخر ثلاثة أشهر فورًا.",
     "اختبار إمكانية استرجاع السجلات القديمة بشكل دوري."
    ],
    "justification": "يحاول المهاجمون محو آثارهم؛ وغالباً ما تحتاج التحقيقات إلى سجلات من أشهر سابقة."
   }
  },
  {
   "id": 40,
   "section": "Logging & Monitoring",
   "tldr": "Intrusion detection/prevention monitors the network.",
   "standards": [
    "PCI DSS v4.0.1 Req. 11.5.1",
    "NIST CSF 2.0 DE.CM-01"
   ],
   "question": "Are intrusion detection/prevention techniques monitoring all traffic at the CDE perimeter and critical points, with alerts sent to staff?",
   "simple": "Are there systems watching the network traffic around the card-data systems that detect (or block) attacks and alert staff?",
   "terms": [
    "IDS (intrusion detection system)",
    "IPS (intrusion prevention system)",
    "Perimeter",
    "CDE (cardholder data environment)"
   ],
   "actions": [
    "Deploy IDS/IPS at critical points and show them on the network diagram.",
    "Keep IDS/IPS engines and signatures up to date.",
    "Respond to IDS/IPS alerts promptly and record the actions taken."
   ],
   "risk": "High",
   "urgency": "Within 1–2 weeks",
   "justification": "IDS/IPS detects attacks in progress that other controls missed.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 11.5.1 (p. 283): \"Intrusion-detection and/or intrusion-prevention techniques are used to detect and/or prevent intrusions into the network as follows: • All traffic is monitored at the perimeter of the CDE. • All traffic is monitored at critical points in the CDE. • Personnel are alerted to suspected compromises. • All intrusion-detection and prevention engines, baselines, and signatures are kept up to date.\"\n\nNIST CSF 2.0 (NIST CSWP 29), DE.CM-01 (p. 21): \"Networks and network services are monitored to find potentially adverse events\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 11.5.1",
     "page": "283",
     "quote": "Intrusion-detection and/or intrusion-prevention techniques are used to detect and/or prevent intrusions into the network as follows: • All traffic is monitored at the perimeter of the CDE. • All traffic is monitored at critical points in the CDE. • Personnel are alerted to suspected compromises. • All intrusion-detection and prevention engines, baselines, and signatures are kept up to date.",
     "raw": "PCI DSS v4.0.1, Requirement 11.5.1 (p. 283): \"Intrusion-detection and/or intrusion-prevention techniques are used to detect and/or prevent intrusions into the network as follows: • All traffic is monitored at the perimeter of the CDE. • All traffic is monitored at critical points in the CDE. • Personnel are alerted to suspected compromises. • All intrusion-detection and prevention engines, baselines, and signatures are kept up to date.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "DE.CM-01",
     "page": "21",
     "quote": "Networks and network services are monitored to find potentially adverse events",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), DE.CM-01 (p. 21): \"Networks and network services are monitored to find potentially adverse events\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "أنظمة كشف/منع التسلل تراقب الشبكة.",
    "question": "هل تراقب تقنيات كشف/منع التسلل كل حركة البيانات عند محيط بيئة CDE والنقاط الحرجة، مع إرسال تنبيهات إلى الموظفين؟",
    "simple": "هل توجد أنظمة تراقب حركة الشبكة حول أنظمة بيانات البطاقات وتكتشف الهجمات (أو تمنعها) وتنبّه الموظفين؟",
    "actions": [
     "نشر أنظمة كشف ومنع التسلل في النقاط الحرجة وإظهارها في مخطط الشبكة.",
     "تحديث محركات هذه الأنظمة وتواقيعها باستمرار.",
     "الاستجابة للتنبيهات بسرعة وتوثيق الإجراءات المتخذة."
    ],
    "justification": "أنظمة IDS/IPS تكتشف الهجمات الجارية التي فاتت الضوابط الأخرى."
   }
  },
  {
   "id": 41,
   "section": "Logging & Monitoring",
   "tldr": "File integrity monitoring detects unauthorized changes.",
   "standards": [
    "PCI DSS v4.0.1 Req. 11.5.2",
    "NIST CSF 2.0 DE.CM-09"
   ],
   "question": "Is a change-detection mechanism (e.g., file integrity monitoring) deployed to alert on unauthorized changes to critical files, with comparisons at least weekly?",
   "simple": "Is there a tool that alerts staff if important system files are changed without permission, checking at least once a week?",
   "terms": [
    "File integrity monitoring (FIM)",
    "Critical files"
   ],
   "actions": [
    "Define the critical files to be monitored for changes.",
    "Configure alerts and compare critical files at least weekly.",
    "Investigate all alerts and document the outcome."
   ],
   "risk": "Medium",
   "urgency": "Within 1–2 weeks",
   "justification": "Unexpected changes to system files are a key sign of compromise.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 11.5.2 (p. 286): \"A change-detection mechanism (for example, file integrity monitoring tools) is deployed as follows: • To alert personnel to unauthorized modification (including changes, additions, and deletions) of critical files. • To perform critical file comparisons at least once weekly.\"\n\nNIST CSF 2.0 (NIST CSWP 29), DE.CM-09 (p. 21): \"Computing hardware and software, runtime environments, and their data are monitored to find potentially adverse events\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 11.5.2",
     "page": "286",
     "quote": "A change-detection mechanism (for example, file integrity monitoring tools) is deployed as follows: • To alert personnel to unauthorized modification (including changes, additions, and deletions) of critical files. • To perform critical file comparisons at least once weekly.",
     "raw": "PCI DSS v4.0.1, Requirement 11.5.2 (p. 286): \"A change-detection mechanism (for example, file integrity monitoring tools) is deployed as follows: • To alert personnel to unauthorized modification (including changes, additions, and deletions) of critical files. • To perform critical file comparisons at least once weekly.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "DE.CM-09",
     "page": "21",
     "quote": "Computing hardware and software, runtime environments, and their data are monitored to find potentially adverse events",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), DE.CM-09 (p. 21): \"Computing hardware and software, runtime environments, and their data are monitored to find potentially adverse events\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "مراقبة سلامة الملفات تكتشف التغييرات غير المصرح بها.",
    "question": "هل تم نشر آلية لاكتشاف التغييرات (مثل مراقبة سلامة الملفات) للتنبيه عند حدوث تغييرات غير مصرح بها على الملفات الحرجة، مع إجراء المقارنات أسبوعياً على الأقل؟",
    "simple": "هل توجد أداة تنبّه الموظفين إذا تم تغيير ملفات النظام المهمة دون إذن، وتقوم بالفحص مرة أسبوعياً على الأقل؟",
    "actions": [
     "تحديد الملفات الحرجة التي يجب مراقبة تغييرها.",
     "ضبط التنبيهات ومقارنة الملفات الحرجة أسبوعيًا على الأقل.",
     "التحقيق في جميع التنبيهات وتوثيق النتيجة."
    ],
    "justification": "التغييرات غير المتوقعة في ملفات النظام علامة رئيسية على الاختراق."
   }
  },
  {
   "id": 42,
   "section": "Incident Response & Business Continuity",
   "tldr": "An incident response plan exists and is ready to use.",
   "standards": [
    "PCI DSS v4.0.1 Req. 12.10.1",
    "NIST CSF 2.0 ID.IM-04",
    "NIST CSF 2.0 RS.MA-01"
   ],
   "question": "Is there an incident response plan with roles, communication strategies (including notifying card brands and acquirers), containment procedures, and business recovery?",
   "simple": "Does the bank have a written plan for what to do during a cyberattack: who does what, who must be told (including the card companies), how to stop the damage, and how to get the business running again?",
   "terms": [
    "Incident",
    "Incident response plan",
    "Card brands",
    "Acquirer",
    "Containment"
   ],
   "actions": [
    "Establish a documented incident response plan.",
    "Include roles, contacts, containment steps and recovery procedures in the plan.",
    "Include card brand and acquirer notification procedures."
   ],
   "risk": "High",
   "urgency": "Within 1–2 weeks",
   "justification": "A slow or confused response turns a small incident into a major breach.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 12.10.1 (p. 327): \"An incident response plan exists and is ready to be activated in the event of a suspected or confirmed security incident. The plan includes, but is not limited to: • Roles, responsibilities, and communication and contact strategies in the event of a suspected or confirmed security incident, including notification of payment brands and acquirers, at a minimum. • Incident response procedures with specific containment and mitigation activities for different types of incidents. • Business recovery and continuity procedures. • Data backup processes. • Analysis of legal requirements for reporting compromises. • Coverage and responses of all critical system components. • Reference or inclusion of incident response procedures from the payment brands.\"\n\nNIST CSF 2.0 (NIST CSWP 29), ID.IM-04 (p. 19): \"Incident response plans and other cybersecurity plans that affect operations are established, communicated, maintained, and improved\"\n\nNIST CSF 2.0 (NIST CSWP 29), RS.MA-01 (p. 22): \"The incident response plan is executed in coordination with relevant third parties once an incident is declared\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 12.10.1",
     "page": "327",
     "quote": "An incident response plan exists and is ready to be activated in the event of a suspected or confirmed security incident. The plan includes, but is not limited to: • Roles, responsibilities, and communication and contact strategies in the event of a suspected or confirmed security incident, including notification of payment brands and acquirers, at a minimum. • Incident response procedures with specific containment and mitigation activities for different types of incidents. • Business recovery and continuity procedures. • Data backup processes. • Analysis of legal requirements for reporting compromises. • Coverage and responses of all critical system components. • Reference or inclusion of incident response procedures from the payment brands.",
     "raw": "PCI DSS v4.0.1, Requirement 12.10.1 (p. 327): \"An incident response plan exists and is ready to be activated in the event of a suspected or confirmed security incident. The plan includes, but is not limited to: • Roles, responsibilities, and communication and contact strategies in the event of a suspected or confirmed security incident, including notification of payment brands and acquirers, at a minimum. • Incident response procedures with specific containment and mitigation activities for different types of incidents. • Business recovery and continuity procedures. • Data backup processes. • Analysis of legal requirements for reporting compromises. • Coverage and responses of all critical system components. • Reference or inclusion of incident response procedures from the payment brands.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "ID.IM-04",
     "page": "19",
     "quote": "Incident response plans and other cybersecurity plans that affect operations are established, communicated, maintained, and improved",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), ID.IM-04 (p. 19): \"Incident response plans and other cybersecurity plans that affect operations are established, communicated, maintained, and improved\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "RS.MA-01",
     "page": "22",
     "quote": "The incident response plan is executed in coordination with relevant third parties once an incident is declared",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), RS.MA-01 (p. 22): \"The incident response plan is executed in coordination with relevant third parties once an incident is declared\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "توجد خطة للاستجابة للحوادث وهي جاهزة للاستخدام.",
    "question": "هل توجد خطة للاستجابة للحوادث تتضمن الأدوار واستراتيجيات التواصل (بما في ذلك إبلاغ شركات البطاقات والبنوك المحصِّلة) وإجراءات الاحتواء واستعادة الأعمال؟",
    "simple": "هل لدى البنك خطة مكتوبة لما يجب فعله أثناء أي هجوم إلكتروني: من يفعل ماذا، ومن يجب إبلاغه (بما في ذلك شركات البطاقات)، وكيف يتم إيقاف الضرر، وكيف تعود الأعمال إلى العمل؟",
    "actions": [
     "وضع خطة موثقة للاستجابة للحوادث.",
     "تضمين الأدوار وجهات الاتصال وخطوات الاحتواء وإجراءات التعافي في الخطة.",
     "تضمين إجراءات إبلاغ شركات البطاقات والبنك المُحصِّل."
    ],
    "justification": "الاستجابة البطيئة أو المرتبكة تحوّل حادثاً صغيراً إلى اختراق كبير."
   }
  },
  {
   "id": 43,
   "section": "Incident Response & Business Continuity",
   "tldr": "The incident response plan is reviewed and tested every year.",
   "standards": [
    "PCI DSS v4.0.1 Req. 12.10.2",
    "NIST CSF 2.0 ID.IM-04"
   ],
   "question": "Is the incident response plan reviewed, updated, and tested at least once every 12 months?",
   "simple": "Is that plan reviewed, updated and practised (e.g., through a drill) at least once a year?",
   "terms": [
    "Incident response plan",
    "Tabletop exercise"
   ],
   "actions": [
    "Test the incident response plan at least once a year (e.g., tabletop exercise) and document the results.",
    "Update the plan using lessons learned.",
    "Review the plan annually and record the review date."
   ],
   "risk": "Medium",
   "urgency": "Within 1–3 months",
   "justification": "Untested plans usually fail in a real incident.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 12.10.2 (p. 328): \"At least once every 12 months, the security incident response plan is: • Reviewed and the content is updated as needed. • Tested, including all elements listed in Requirement 12.10.1.\"\n\nNIST CSF 2.0 (NIST CSWP 29), ID.IM-04 (p. 19): \"Incident response plans and other cybersecurity plans that affect operations are established, communicated, maintained, and improved\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 12.10.2",
     "page": "328",
     "quote": "At least once every 12 months, the security incident response plan is: • Reviewed and the content is updated as needed. • Tested, including all elements listed in Requirement 12.10.1.",
     "raw": "PCI DSS v4.0.1, Requirement 12.10.2 (p. 328): \"At least once every 12 months, the security incident response plan is: • Reviewed and the content is updated as needed. • Tested, including all elements listed in Requirement 12.10.1.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "ID.IM-04",
     "page": "19",
     "quote": "Incident response plans and other cybersecurity plans that affect operations are established, communicated, maintained, and improved",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), ID.IM-04 (p. 19): \"Incident response plans and other cybersecurity plans that affect operations are established, communicated, maintained, and improved\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "تتم مراجعة خطة الاستجابة للحوادث واختبارها كل عام.",
    "question": "هل تتم مراجعة خطة الاستجابة للحوادث وتحديثها واختبارها مرة كل 12 شهراً على الأقل؟",
    "simple": "هل تتم مراجعة هذه الخطة وتحديثها والتدرب عليها (مثلاً من خلال تمرين محاكاة) مرة واحدة في السنة على الأقل؟",
    "actions": [
     "اختبار خطة الاستجابة للحوادث مرة سنويًا على الأقل (مثل تمرين محاكاة مكتبي) وتوثيق النتائج.",
     "تحديث الخطة وفق الدروس المستفادة.",
     "مراجعة الخطة سنويًا وتسجيل تاريخ المراجعة."
    ],
    "justification": "الخطط غير المختبرة عادةً ما تفشل في الحوادث الحقيقية."
   }
  },
  {
   "id": 44,
   "section": "Incident Response & Business Continuity",
   "tldr": "Incident responders are trained.",
   "standards": [
    "PCI DSS v4.0.1 Req. 12.10.4"
   ],
   "question": "Are personnel responsible for incident response appropriately and periodically trained?",
   "simple": "Are the people on the incident response team trained regularly so they know exactly what to do?",
   "terms": [
    "Incident"
   ],
   "actions": [
    "Formally appoint the incident response team.",
    "Train every team member on their response duties and keep training records.",
    "Set and follow a defined training frequency."
   ],
   "risk": "Medium",
   "urgency": "Within 1–3 months",
   "justification": "Trained responders contain incidents faster and preserve evidence.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 12.10.4 (p. 330): \"Personnel responsible for responding to suspected and confirmed security incidents are appropriately and periodically trained on their incident response responsibilities.\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 12.10.4",
     "page": "330",
     "quote": "Personnel responsible for responding to suspected and confirmed security incidents are appropriately and periodically trained on their incident response responsibilities.",
     "raw": "PCI DSS v4.0.1, Requirement 12.10.4 (p. 330): \"Personnel responsible for responding to suspected and confirmed security incidents are appropriately and periodically trained on their incident response responsibilities.\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "فريق الاستجابة للحوادث مدرَّب.",
    "question": "هل يتم تدريب الموظفين المسؤولين عن الاستجابة للحوادث تدريباً مناسباً ودورياً؟",
    "simple": "هل يتم تدريب أعضاء فريق الاستجابة للحوادث بانتظام حتى يعرفوا بالضبط ما يجب عليهم فعله؟",
    "actions": [
     "تعيين فريق الاستجابة للحوادث بشكل رسمي.",
     "تدريب كل عضو على مهام الاستجابة والاحتفاظ بسجلات التدريب.",
     "تحديد وتيرة للتدريب والالتزام بها."
    ],
    "justification": "فريق الاستجابة المدرَّب يحتوي الحوادث بشكل أسرع ويحافظ على الأدلة."
   }
  },
  {
   "id": 45,
   "section": "Incident Response & Business Continuity",
   "tldr": "There is a procedure for card numbers found in unexpected places.",
   "standards": [
    "PCI DSS v4.0.1 Req. 12.10.7"
   ],
   "question": "Are incident response procedures in place for when stored PAN is found anywhere it is not expected?",
   "simple": "If card numbers turn up somewhere they shouldn't be (e.g., in an email or a spreadsheet on a shared drive), is there a set procedure for dealing with it?",
   "terms": [
    "PAN (primary account number)",
    "Incident response plan"
   ],
   "actions": [
    "Establish a procedure for handling PAN found in unexpected places.",
    "Include retrieval, secure deletion or migration into the CDE in the procedure.",
    "Use data discovery tools to find stray PAN."
   ],
   "risk": "Medium",
   "urgency": "Within 1–3 months",
   "justification": "Card data in unexpected places (e.g., emails, spreadsheets) is usually unprotected.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 12.10.7 (p. 333): \"Incident response procedures are in place, to be initiated upon the detection of stored PAN anywhere it is not expected, and include: • Determining what to do if PAN is discovered outside the CDE, including its retrieval, secure deletion, and/or migration into the currently defined CDE, as applicable. • Identifying whether sensitive authentication data is stored with PAN. • Determining where the account data came from and how it ended up where it was not expected. • Remediating data leaks or process gaps that resulted in the account data being where it was not expected.\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 12.10.7",
     "page": "333",
     "quote": "Incident response procedures are in place, to be initiated upon the detection of stored PAN anywhere it is not expected, and include: • Determining what to do if PAN is discovered outside the CDE, including its retrieval, secure deletion, and/or migration into the currently defined CDE, as applicable. • Identifying whether sensitive authentication data is stored with PAN. • Determining where the account data came from and how it ended up where it was not expected. • Remediating data leaks or process gaps that resulted in the account data being where it was not expected.",
     "raw": "PCI DSS v4.0.1, Requirement 12.10.7 (p. 333): \"Incident response procedures are in place, to be initiated upon the detection of stored PAN anywhere it is not expected, and include: • Determining what to do if PAN is discovered outside the CDE, including its retrieval, secure deletion, and/or migration into the currently defined CDE, as applicable. • Identifying whether sensitive authentication data is stored with PAN. • Determining where the account data came from and how it ended up where it was not expected. • Remediating data leaks or process gaps that resulted in the account data being where it was not expected.\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "يوجد إجراء للتعامل مع أرقام البطاقات التي يُعثر عليها في أماكن غير متوقعة.",
    "question": "هل توجد إجراءات للاستجابة للحوادث في حال العثور على رقم PAN مخزن في أي مكان غير متوقع؟",
    "simple": "إذا ظهرت أرقام بطاقات في مكان لا ينبغي أن تكون فيه (مثل بريد إلكتروني أو جدول بيانات على مجلد مشترك)، فهل يوجد إجراء محدد للتعامل مع ذلك؟",
    "actions": [
     "وضع إجراء للتعامل مع أرقام البطاقات التي تُكتشف في أماكن غير متوقعة.",
     "تضمين الاسترجاع أو الحذف الآمن أو النقل إلى بيئة بيانات البطاقات في الإجراء.",
     "استخدام أدوات اكتشاف البيانات للعثور على أرقام البطاقات المتناثرة."
    ],
    "justification": "بيانات البطاقات الموجودة في أماكن غير متوقعة (مثل رسائل البريد الإلكتروني وجداول البيانات) تكون عادةً غير محمية."
   }
  },
  {
   "id": 46,
   "section": "Incident Response & Business Continuity",
   "tldr": "Backups are created, protected, and tested.",
   "standards": [
    "NIST CSF 2.0 PR.DS-11",
    "NIST CSF 2.0 RC.RP-03"
   ],
   "question": "Are backups of data created, protected, maintained, and regularly tested, with their integrity checked before restoring?",
   "simple": "Does the bank make copies of its important data, keep them safe, and regularly test that they can be restored and haven't been damaged?",
   "terms": [
    "Backup",
    "Restoration",
    "Integrity check"
   ],
   "actions": [
    "Define a backup schedule that covers all critical systems and data.",
    "Test restores regularly and keep the results.",
    "Keep at least one backup copy offline or immutable."
   ],
   "risk": "High",
   "urgency": "Within 1–2 weeks",
   "justification": "Reliable backups are the main defence against ransomware and are needed to keep banking services running.",
   "citationRaw": "NIST CSF 2.0 (NIST CSWP 29), PR.DS-11 (p. 20): \"Backups of data are created, protected, maintained, and tested\"\n\nNIST CSF 2.0 (NIST CSWP 29), RC.RP-03 (p. 23): \"The integrity of backups and other restoration assets is verified before using them for restoration\"",
   "citations": [
    {
     "standard": "NIST CSF 2.0",
     "control": "PR.DS-11",
     "page": "20",
     "quote": "Backups of data are created, protected, maintained, and tested",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), PR.DS-11 (p. 20): \"Backups of data are created, protected, maintained, and tested\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "RC.RP-03",
     "page": "23",
     "quote": "The integrity of backups and other restoration assets is verified before using them for restoration",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), RC.RP-03 (p. 23): \"The integrity of backups and other restoration assets is verified before using them for restoration\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "يتم إنشاء النسخ الاحتياطية وحمايتها واختبارها.",
    "question": "هل يتم إنشاء نسخ احتياطية من البيانات وحمايتها والمحافظة عليها واختبارها بانتظام، مع التحقق من سلامتها قبل الاستعادة؟",
    "simple": "هل يقوم البنك بعمل نسخ من بياناته المهمة، ويحفظها بأمان، ويختبر بانتظام إمكانية استعادتها والتأكد من أنها لم تتلف؟",
    "actions": [
     "تحديد جدول للنسخ الاحتياطي يشمل جميع الأنظمة والبيانات الحرجة.",
     "اختبار الاستعادة بانتظام والاحتفاظ بالنتائج.",
     "الاحتفاظ بنسخة احتياطية واحدة على الأقل غير متصلة أو غير قابلة للتعديل."
    ],
    "justification": "النسخ الاحتياطية الموثوقة هي خط الدفاع الرئيسي ضد برامج الفدية، وهي ضرورية لاستمرار الخدمات المصرفية."
   }
  },
  {
   "id": 47,
   "section": "Vendor & Supply Chain Risk",
   "tldr": "A list of all third-party service providers is maintained.",
   "standards": [
    "PCI DSS v4.0.1 Req. 12.8.1",
    "NIST CSF 2.0 GV.SC-04"
   ],
   "question": "Is there a list of all third-party service providers (TPSPs) that handle account data or could affect its security, with a description of each service?",
   "simple": "Does the bank keep a list of all the outside companies that handle card data or could affect its security, with a description of what each one does?",
   "terms": [
    "TPSP (third-party service provider)",
    "Account data"
   ],
   "actions": [
    "Maintain a list of all third-party service providers (TPSPs).",
    "Reconcile the list with contracts and payments and add any missing vendors.",
    "Describe the service provided by each TPSP in the list."
   ],
   "risk": "Medium",
   "urgency": "Within 1–3 months",
   "justification": "Unknown vendors cannot be assessed; many breaches start at a third party.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 12.8.1 (p. 315): \"A list of all third-party service providers (TPSPs) with which account data is shared or that could affect the security of account data is maintained, including a description for each of the services provided.\"\n\nNIST CSF 2.0 (NIST CSWP 29), GV.SC-04 (p. 17): \"Suppliers are known and prioritized by criticality\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 12.8.1",
     "page": "315",
     "quote": "A list of all third-party service providers (TPSPs) with which account data is shared or that could affect the security of account data is maintained, including a description for each of the services provided.",
     "raw": "PCI DSS v4.0.1, Requirement 12.8.1 (p. 315): \"A list of all third-party service providers (TPSPs) with which account data is shared or that could affect the security of account data is maintained, including a description for each of the services provided.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "GV.SC-04",
     "page": "17",
     "quote": "Suppliers are known and prioritized by criticality",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), GV.SC-04 (p. 17): \"Suppliers are known and prioritized by criticality\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "يتم الاحتفاظ بقائمة بجميع مقدمي الخدمات من الأطراف الخارجية.",
    "question": "هل توجد قائمة بجميع مقدمي الخدمات من الأطراف الخارجية (TPSPs) الذين يتعاملون مع بيانات الحسابات أو قد يؤثرون على أمنها، مع وصف لكل خدمة؟",
    "simple": "هل يحتفظ البنك بقائمة بجميع الشركات الخارجية التي تتعامل مع بيانات البطاقات أو قد تؤثر على أمنها، مع وصف لما تقوم به كل منها؟",
    "actions": [
     "الاحتفاظ بقائمة بجميع مقدمي الخدمات من الأطراف الثالثة.",
     "مطابقة القائمة مع العقود والمدفوعات وإضافة أي موردين ناقصين.",
     "وصف الخدمة التي يقدمها كل مقدم خدمة في القائمة."
    ],
    "justification": "لا يمكن تقييم موردين غير معروفين؛ والعديد من الاختراقات تبدأ من طرف خارجي."
   }
  },
  {
   "id": 48,
   "section": "Vendor & Supply Chain Risk",
   "tldr": "Vendor contracts include security responsibilities.",
   "standards": [
    "PCI DSS v4.0.1 Req. 12.8.2",
    "NIST CSF 2.0 GV.SC-05"
   ],
   "question": "Do written agreements with all TPSPs include their acknowledgment of responsibility for the security of account data?",
   "simple": "Do the contracts with those outside companies state in writing that they are responsible for protecting the card data they handle?",
   "terms": [
    "Written agreement",
    "TPSP (third-party service provider)"
   ],
   "actions": [
    "Put written agreements in place with all key TPSPs.",
    "Include clear security responsibility clauses in each contract.",
    "Keep contracts current and renew them before they expire."
   ],
   "risk": "Medium",
   "urgency": "Within 1–3 months",
   "justification": "Without contractual responsibility, the bank has limited recourse if a vendor causes a breach.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 12.8.2 (p. 316): \"Written agreements with TPSPs are maintained as follows: • Written agreements are maintained with all TPSPs with which account data is shared or that could affect the security of the CDE. • Written agreements include acknowledgments from TPSPs that TPSPs are responsible for the security of account data the TPSPs possess or otherwise store, process, or transmit on behalf of the entity, or to the extent that the TPSP could impact the security of the entity’s cardholder data and/or sensitive authentication data.\"\n\nNIST CSF 2.0 (NIST CSWP 29), GV.SC-05 (p. 18): \"Requirements to address cybersecurity risks in supply chains are established, prioritized, and integrated into contracts and other types of agreements with suppliers and other relevant third parties\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 12.8.2",
     "page": "316",
     "quote": "Written agreements with TPSPs are maintained as follows: • Written agreements are maintained with all TPSPs with which account data is shared or that could affect the security of the CDE. • Written agreements include acknowledgments from TPSPs that TPSPs are responsible for the security of account data the TPSPs possess or otherwise store, process, or transmit on behalf of the entity, or to the extent that the TPSP could impact the security of the entity’s cardholder data and/or sensitive authentication data.",
     "raw": "PCI DSS v4.0.1, Requirement 12.8.2 (p. 316): \"Written agreements with TPSPs are maintained as follows: • Written agreements are maintained with all TPSPs with which account data is shared or that could affect the security of the CDE. • Written agreements include acknowledgments from TPSPs that TPSPs are responsible for the security of account data the TPSPs possess or otherwise store, process, or transmit on behalf of the entity, or to the extent that the TPSP could impact the security of the entity’s cardholder data and/or sensitive authentication data.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "GV.SC-05",
     "page": "18",
     "quote": "Requirements to address cybersecurity risks in supply chains are established, prioritized, and integrated into contracts and other types of agreements with suppliers and other relevant third parties",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), GV.SC-05 (p. 18): \"Requirements to address cybersecurity risks in supply chains are established, prioritized, and integrated into contracts and other types of agreements with suppliers and other relevant third parties\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "عقود الموردين تتضمن المسؤوليات الأمنية.",
    "question": "هل تتضمن الاتفاقيات المكتوبة مع جميع مقدمي الخدمات (TPSPs) إقرارهم بمسؤوليتهم عن أمن بيانات الحسابات؟",
    "simple": "هل تنص العقود مع تلك الشركات الخارجية كتابةً على أنها مسؤولة عن حماية بيانات البطاقات التي تتعامل معها؟",
    "actions": [
     "إبرام اتفاقيات مكتوبة مع جميع مقدمي الخدمات الرئيسيين.",
     "تضمين بنود واضحة للمسؤوليات الأمنية في كل عقد.",
     "الحفاظ على سريان العقود وتجديدها قبل انتهائها."
    ],
    "justification": "بدون مسؤولية تعاقدية، تكون خيارات البنك محدودة إذا تسبب مورد في اختراق."
   }
  },
  {
   "id": 49,
   "section": "Vendor & Supply Chain Risk",
   "tldr": "Vendors' compliance is monitored every year.",
   "standards": [
    "PCI DSS v4.0.1 Req. 12.8.4",
    "NIST CSF 2.0 GV.SC-07"
   ],
   "question": "Is there a program to monitor each TPSP's PCI DSS compliance status at least once every 12 months?",
   "simple": "At least once a year, does the bank check whether each of those outside companies still meets the PCI DSS rules?",
   "terms": [
    "Compliance status",
    "AOC (Attestation of Compliance)",
    "TPSP (third-party service provider)"
   ],
   "actions": [
    "Run a program to monitor vendors' compliance at least once a year.",
    "Collect current Attestations of Compliance (AOCs) from key TPSPs.",
    "Follow up on expired or missing AOCs."
   ],
   "risk": "Medium",
   "urgency": "Within 1–3 months",
   "justification": "A vendor's security can weaken over time; annual checks catch this.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 12.8.4 (p. 319): \"A program is implemented to monitor TPSPs’ PCI DSS compliance status at least once every 12 months.\"\n\nNIST CSF 2.0 (NIST CSWP 29), GV.SC-07 (p. 18): \"The risks posed by a supplier, their products and services, and other third parties are understood, recorded, prioritized, assessed, responded to, and monitored over the course of the relationship\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 12.8.4",
     "page": "319",
     "quote": "A program is implemented to monitor TPSPs’ PCI DSS compliance status at least once every 12 months.",
     "raw": "PCI DSS v4.0.1, Requirement 12.8.4 (p. 319): \"A program is implemented to monitor TPSPs’ PCI DSS compliance status at least once every 12 months.\""
    },
    {
     "standard": "NIST CSF 2.0",
     "control": "GV.SC-07",
     "page": "18",
     "quote": "The risks posed by a supplier, their products and services, and other third parties are understood, recorded, prioritized, assessed, responded to, and monitored over the course of the relationship",
     "raw": "NIST CSF 2.0 (NIST CSWP 29), GV.SC-07 (p. 18): \"The risks posed by a supplier, their products and services, and other third parties are understood, recorded, prioritized, assessed, responded to, and monitored over the course of the relationship\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "تتم مراقبة امتثال الموردين كل عام.",
    "question": "هل يوجد برنامج لمراقبة حالة امتثال كل مقدم خدمة (TPSP) لمعيار PCI DSS مرة كل 12 شهراً على الأقل؟",
    "simple": "مرة في السنة على الأقل، هل يتحقق البنك مما إذا كانت كل شركة من تلك الشركات الخارجية ما زالت تستوفي قواعد PCI DSS؟",
    "actions": [
     "تطبيق برنامج لمتابعة التزام الموردين مرة سنويًا على الأقل.",
     "جمع شهادات الالتزام (AOC) الحالية من مقدمي الخدمات الرئيسيين.",
     "متابعة الشهادات المنتهية أو المفقودة."
    ],
    "justification": "قد يضعف أمن المورد مع مرور الوقت؛ والفحوصات السنوية تكشف ذلك."
   }
  },
  {
   "id": 50,
   "section": "Vendor & Supply Chain Risk",
   "tldr": "Responsibility for each PCI DSS requirement is split clearly with vendors.",
   "standards": [
    "PCI DSS v4.0.1 Req. 12.8.5"
   ],
   "question": "Is it documented which PCI DSS requirements are managed by each TPSP, by the bank, or shared?",
   "simple": "Is it clearly written down which security rules each outside company takes care of, which the bank takes care of, and which they share?",
   "terms": [
    "Responsibility matrix",
    "TPSP (third-party service provider)"
   ],
   "actions": [
    "Maintain a responsibility matrix for each key TPSP.",
    "Assign a clear owner to every shared requirement.",
    "Keep the matrix consistent with the contracts."
   ],
   "risk": "Low",
   "urgency": "Within 1–3 months",
   "justification": "Unclear responsibility leads to controls that each side assumes the other is doing.",
   "citationRaw": "PCI DSS v4.0.1, Requirement 12.8.5 (p. 321): \"Information is maintained about which PCI DSS requirements are managed by each TPSP, which are managed by the entity, and any that are shared between the TPSP and the entity.\"",
   "citations": [
    {
     "standard": "PCI DSS v4.0.1",
     "control": "Req. 12.8.5",
     "page": "321",
     "quote": "Information is maintained about which PCI DSS requirements are managed by each TPSP, which are managed by the entity, and any that are shared between the TPSP and the entity.",
     "raw": "PCI DSS v4.0.1, Requirement 12.8.5 (p. 321): \"Information is maintained about which PCI DSS requirements are managed by each TPSP, which are managed by the entity, and any that are shared between the TPSP and the entity.\""
    }
   ],
   "status": "Not checked",
   "ar": {
    "tldr": "توزيع المسؤولية عن كل متطلب من متطلبات PCI DSS واضح مع الموردين.",
    "question": "هل تم توثيق متطلبات PCI DSS التي يديرها كل مقدم خدمة (TPSP)، وتلك التي يديرها البنك، وتلك المشتركة بينهما؟",
    "simple": "هل هو موثق بوضوح أي القواعد الأمنية تتولاها كل شركة خارجية، وأيها يتولاها البنك، وأيها يتشاركانها؟",
    "actions": [
     "الاحتفاظ بمصفوفة مسؤوليات لكل مقدم خدمة رئيسي.",
     "تحديد مسؤول واضح لكل متطلب مشترك.",
     "الحفاظ على اتساق المصفوفة مع العقود."
    ],
    "justification": "المسؤولية غير الواضحة تؤدي إلى ضوابط يفترض كل طرف أن الطرف الآخر يقوم بها."
   }
  }
 ],
 "glossary": {
  "Information security policy": {
   "en": "The bank's official written rules for protecting its information and IT systems.",
   "arName": "سياسة أمن المعلومات",
   "ar": "القواعد الرسمية المكتوبة للبنك لحماية معلوماته وأنظمة تقنية المعلومات لديه."
  },
  "Roles and responsibilities": {
   "en": "A clear statement of who is expected to do which security tasks.",
   "arName": "الأدوار والمسؤوليات",
   "ar": "بيان واضح يحدد من المسؤول عن كل مهمة أمنية."
  },
  "Acknowledgment": {
   "en": "A signed or recorded confirmation that a person has read and accepts something.",
   "arName": "الإقرار",
   "ar": "تأكيد موقَّع أو مسجَّل بأن الشخص قد قرأ أمراً ما ويقبله."
  },
  "PCI DSS": {
   "en": "Payment Card Industry Data Security Standard: the security rulebook every organization that handles payment cards must follow. It is set by the major card companies (Visa, Mastercard, etc.).",
   "arName": "معيار أمن بيانات صناعة بطاقات الدفع",
   "ar": "مجموعة القواعد الأمنية التي يجب على كل جهة تتعامل مع بطاقات الدفع الالتزام بها، وتضعها شركات البطاقات الكبرى (فيزا، ماستركارد، وغيرها)."
  },
  "NIST CSF": {
   "en": "NIST Cybersecurity Framework: a widely used guide from the U.S. National Institute of Standards and Technology that organizes good security practice into six functions: Govern, Identify, Protect, Detect, Respond and Recover.",
   "arName": "إطار الأمن السيبراني من NIST",
   "ar": "دليل واسع الاستخدام صادر عن المعهد الوطني الأمريكي للمعايير والتقنية، ينظّم الممارسات الأمنية الجيدة في ست وظائف: الحوكمة، والتحديد، والحماية، والكشف، والاستجابة، والتعافي."
  },
  "Targeted risk analysis": {
   "en": "A short written study of one specific activity. It records what is being protected, what could go wrong, and how likely and harmful that would be, and uses this to justify how often the activity is done.",
   "arName": "تحليل المخاطر الموجَّه",
   "ar": "دراسة مكتوبة قصيرة لنشاط محدد، توضح ما الذي تتم حمايته، وما الذي قد يحدث من خطأ، ومدى احتمال ذلك وضرره، وتُستخدم لتبرير عدد مرات تنفيذ النشاط."
  },
  "Likelihood / impact": {
   "en": "How likely something bad is to happen, and how much damage it would cause if it did.",
   "arName": "الاحتمالية / الأثر",
   "ar": "مدى احتمال وقوع أمر سيئ، ومقدار الضرر الذي سيسببه إن وقع."
  },
  "Phishing": {
   "en": "Fake emails or messages that pretend to come from someone trusted, to trick people into giving away passwords or opening harmful files.",
   "arName": "التصيد الاحتيالي",
   "ar": "رسائل بريد أو رسائل مزيفة تدّعي أنها من جهة موثوقة، بهدف خداع الأشخاص لكشف كلمات المرور أو فتح ملفات ضارة."
  },
  "Social engineering": {
   "en": "Manipulating people (by email, phone or in person) into giving away information or access.",
   "arName": "الهندسة الاجتماعية",
   "ar": "التلاعب بالأشخاص (عبر البريد أو الهاتف أو وجهاً لوجه) لدفعهم إلى كشف معلومات أو منح صلاحيات."
  },
  "Security awareness program": {
   "en": "Ongoing training that teaches staff safe habits and how to spot attacks.",
   "arName": "برنامج التوعية الأمنية",
   "ar": "تدريب مستمر يعلّم الموظفين العادات الآمنة وكيفية اكتشاف الهجمات."
  },
  "Automated mechanism": {
   "en": "A tool that does a task by itself, without a person doing it by hand (e.g., an email filter that blocks fake emails).",
   "arName": "آلية آلية",
   "ar": "أداة تنفذ مهمة بنفسها دون أن يقوم بها شخص يدوياً (مثل مرشِّح بريد يحجب الرسائل المزيفة)."
  },
  "Access control model": {
   "en": "The bank's defined method for deciding who is allowed to access what.",
   "arName": "نموذج التحكم في الوصول",
   "ar": "الطريقة المحددة لدى البنك لتقرير من يُسمح له بالوصول إلى ماذا."
  },
  "Least privilege": {
   "en": "Giving each person only the minimum access they need to do their job, and nothing more.",
   "arName": "مبدأ الحد الأدنى من الصلاحيات",
   "ar": "منح كل شخص الحد الأدنى فقط من الصلاحيات التي يحتاجها لأداء عمله، ولا شيء أكثر."
  },
  "Privileges": {
   "en": "Permissions to view, change or manage something in a system.",
   "arName": "الصلاحيات",
   "ar": "أذونات لعرض شيء ما في نظام أو تغييره أو إدارته."
  },
  "User account": {
   "en": "A person's login on a system.",
   "arName": "حساب المستخدم",
   "ar": "اسم دخول الشخص على أحد الأنظمة."
  },
  "Third party / vendor": {
   "en": "An outside company that provides products or services to the bank.",
   "arName": "طرف خارجي / مورد",
   "ar": "شركة خارجية تقدم منتجات أو خدمات للبنك."
  },
  "Unique ID": {
   "en": "A username that belongs to exactly one person, so every action can be traced back to them.",
   "arName": "المعرِّف الفريد",
   "ar": "اسم مستخدم يخص شخصاً واحداً فقط، بحيث يمكن تتبع كل إجراء إليه."
  },
  "System components": {
   "en": "Any part of the IT environment: servers, computers, network devices, applications, databases, etc.",
   "arName": "مكونات النظام",
   "ar": "أي جزء من بيئة تقنية المعلومات: الخوادم، والحواسيب، وأجهزة الشبكة، والتطبيقات، وقواعد البيانات، وغيرها."
  },
  "Cardholder data": {
   "en": "The customer's card number (PAN), plus the cardholder name, expiry date and service code when stored with it.",
   "arName": "بيانات حامل البطاقة",
   "ar": "رقم بطاقة العميل (PAN)، بالإضافة إلى اسم حامل البطاقة وتاريخ الانتهاء ورمز الخدمة عند تخزينها معه."
  },
  "Shared / generic ID": {
   "en": "One login used by several people (e.g., 'admin' or 'frontdesk'), which makes it impossible to tell who did what.",
   "arName": "المعرِّف المشترك / العام",
   "ar": "اسم دخول واحد يستخدمه عدة أشخاص (مثل admin أو frontdesk)، مما يجعل من المستحيل معرفة من قام بماذا."
  },
  "Traceable": {
   "en": "Possible to find out exactly which person did something.",
   "arName": "قابل للتتبع",
   "ar": "إمكانية معرفة الشخص الذي قام بإجراء ما بالتحديد."
  },
  "Revoke access": {
   "en": "Take away someone's access.",
   "arName": "إلغاء الصلاحية",
   "ar": "سحب صلاحية الوصول من شخص ما."
  },
  "Inactive account": {
   "en": "An account nobody has logged into for a long period.",
   "arName": "الحساب غير النشط",
   "ar": "حساب لم يسجّل أحد الدخول إليه لفترة طويلة."
  },
  "Account lockout": {
   "en": "Temporarily blocking an account after repeated wrong passwords, to stop attackers from guessing.",
   "arName": "قفل الحساب",
   "ar": "حظر الحساب مؤقتاً بعد إدخال كلمات مرور خاطئة متكررة، لمنع المهاجمين من التخمين."
  },
  "Password complexity": {
   "en": "Rules on how long and varied a password must be. PCI DSS requires at least 12 characters (8 if the system can't support 12), with both letters and numbers.",
   "arName": "تعقيد كلمة المرور",
   "ar": "قواعد تحدد طول كلمة المرور ومدى تنوعها. يشترط معيار PCI DSS ألا تقل عن 12 حرفاً (أو 8 إذا لم يدعم النظام 12)، مع حروف وأرقام معاً."
  },
  "MFA (multi-factor authentication)": {
   "en": "Logging in with two or more different kinds of proof: something you know (password), something you have (phone, token) or something you are (fingerprint).",
   "arName": "المصادقة متعددة العوامل",
   "ar": "تسجيل الدخول باستخدام نوعين أو أكثر من الإثبات: شيء تعرفه (كلمة المرور)، أو شيء تملكه (هاتف، رمز)، أو شيء يميزك (بصمة الإصبع)."
  },
  "Non-console access": {
   "en": "Logging into a system over the network, instead of sitting physically at its own keyboard and screen.",
   "arName": "الوصول غير المباشر (عبر الشبكة)",
   "ar": "تسجيل الدخول إلى نظام عبر الشبكة، بدلاً من الجلوس فعلياً أمام لوحة مفاتيحه وشاشته."
  },
  "CDE (cardholder data environment)": {
   "en": "The people, processes and systems that store, process or send card data, plus any system connected to them.",
   "arName": "بيئة بيانات حاملي البطاقات",
   "ar": "الأشخاص والإجراءات والأنظمة التي تخزن بيانات البطاقات أو تعالجها أو ترسلها، بالإضافة إلى أي نظام متصل بها."
  },
  "Administrator": {
   "en": "A user with high-level powers to change system settings, create accounts, etc.",
   "arName": "المسؤول (مدير النظام)",
   "ar": "مستخدم لديه صلاحيات عالية لتغيير إعدادات النظام وإنشاء الحسابات وغير ذلك."
  },
  "Remote access": {
   "en": "Connecting to the bank's network from outside, e.g., working from home through a VPN.",
   "arName": "الوصول عن بُعد",
   "ar": "الاتصال بشبكة البنك من الخارج، مثل العمل من المنزل عبر شبكة افتراضية خاصة (VPN)."
  },
  "Entry controls": {
   "en": "Physical measures that control who can enter a place, such as badge readers, locks and security guards.",
   "arName": "ضوابط الدخول",
   "ar": "إجراءات مادية تتحكم في من يمكنه دخول مكان ما، مثل قارئات البطاقات والأقفال وحراس الأمن."
  },
  "Physical access": {
   "en": "Being able to physically enter a room or touch the equipment.",
   "arName": "الوصول المادي",
   "ar": "القدرة على دخول غرفة فعلياً أو لمس المعدات."
  },
  "Media": {
   "en": "Anything that stores data: paper, USB drives, hard drives, backup tapes, CDs.",
   "arName": "وسائط التخزين",
   "ar": "أي شيء يخزن البيانات: الورق، ووحدات USB، والأقراص الصلبة، وأشرطة النسخ الاحتياطي، والأقراص المدمجة."
  },
  "Cross-cut shredding": {
   "en": "Shredding paper in two directions into tiny pieces so it cannot be put back together.",
   "arName": "التقطيع المتقاطع",
   "ar": "تقطيع الورق في اتجاهين إلى قطع صغيرة جداً بحيث لا يمكن إعادة تجميعه."
  },
  "Pulping": {
   "en": "Dissolving paper in water and chemicals so it can never be read again.",
   "arName": "التحويل إلى عجينة",
   "ar": "إذابة الورق في الماء والمواد الكيميائية بحيث لا يمكن قراءته مرة أخرى أبداً."
  },
  "NSC (network security control)": {
   "en": "A device or software that controls what traffic can pass between networks. The most common example is a firewall.",
   "arName": "ضابط أمن الشبكة",
   "ar": "جهاز أو برنامج يتحكم في حركة البيانات المسموح بمرورها بين الشبكات، وأشهر مثال عليه الجدار الناري."
  },
  "Firewall": {
   "en": "A gatekeeper between networks that allows or blocks traffic according to a list of rules.",
   "arName": "الجدار الناري",
   "ar": "بوابة بين الشبكات تسمح بحركة البيانات أو تحجبها وفق قائمة من القواعد."
  },
  "Ruleset": {
   "en": "The list of rules a firewall follows to decide what to allow or block.",
   "arName": "مجموعة القواعد",
   "ar": "قائمة القواعد التي يتبعها الجدار الناري لتقرير ما يسمح به وما يحجبه."
  },
  "Port": {
   "en": "A numbered 'door' on a computer that a specific service listens on (e.g., port 443 for secure websites).",
   "arName": "المنفذ",
   "ar": "\"باب\" مرقَّم في الحاسوب تستمع إليه خدمة معينة (مثل المنفذ 443 للمواقع الآمنة)."
  },
  "Protocol": {
   "en": "The agreed 'language' devices use to talk to each other (e.g., HTTPS for secure web, SSH for remote admin).",
   "arName": "البروتوكول",
   "ar": "\"اللغة\" المتفق عليها التي تستخدمها الأجهزة للتواصل فيما بينها (مثل HTTPS للويب الآمن، وSSH للإدارة عن بُعد)."
  },
  "Service": {
   "en": "A program running on a system that offers a function over the network (e.g., a web server).",
   "arName": "الخدمة",
   "ar": "برنامج يعمل على نظام ويقدم وظيفة عبر الشبكة (مثل خادم الويب)."
  },
  "Inbound / outbound traffic": {
   "en": "Data coming into a network (inbound) or going out of it (outbound).",
   "arName": "حركة البيانات الواردة / الصادرة",
   "ar": "البيانات الداخلة إلى الشبكة (الواردة) أو الخارجة منها (الصادرة)."
  },
  "Deny by default": {
   "en": "Block everything unless it has been specifically allowed.",
   "arName": "الرفض الافتراضي",
   "ar": "حجب كل شيء ما لم يتم السماح به صراحةً."
  },
  "Trusted network": {
   "en": "A network the bank itself controls and manages.",
   "arName": "الشبكة الموثوقة",
   "ar": "شبكة يتحكم فيها البنك نفسه ويديرها."
  },
  "Untrusted network": {
   "en": "A network outside the bank's control, such as the internet.",
   "arName": "الشبكة غير الموثوقة",
   "ar": "شبكة خارج سيطرة البنك، مثل الإنترنت."
  },
  "Wireless network": {
   "en": "A Wi-Fi network.",
   "arName": "الشبكة اللاسلكية",
   "ar": "شبكة واي فاي."
  },
  "Vendor defaults": {
   "en": "The factory settings and passwords a device or product ships with. They are often publicly known, so attackers try them first.",
   "arName": "الإعدادات الافتراضية للمصنّع",
   "ar": "الإعدادات وكلمات المرور التي يأتي بها الجهاز أو المنتج من المصنع، وغالباً ما تكون معروفة للعامة، لذا يجربها المهاجمون أولاً."
  },
  "SNMP": {
   "en": "Simple Network Management Protocol: used to monitor and manage network devices. Its default settings ('community strings') are well known and easy to abuse.",
   "arName": "بروتوكول إدارة الشبكة البسيط",
   "ar": "يُستخدم لمراقبة أجهزة الشبكة وإدارتها، وإعداداته الافتراضية (\"سلاسل المجتمع\") معروفة على نطاق واسع ويسهل استغلالها."
  },
  "Encryption key": {
   "en": "A secret value used to lock (encrypt) and unlock (decrypt) data.",
   "arName": "مفتاح التشفير",
   "ar": "قيمة سرية تُستخدم لقفل البيانات (تشفيرها) وفتحها (فك تشفيرها)."
  },
  "Segmentation": {
   "en": "Splitting a network into separate zones so a problem in one zone cannot easily reach another. Done properly, it shrinks the part of the network PCI DSS applies to.",
   "arName": "تقسيم الشبكة",
   "ar": "تقسيم الشبكة إلى مناطق منفصلة بحيث لا تصل مشكلة في منطقة ما بسهولة إلى منطقة أخرى. وعند تطبيقه بشكل صحيح، يقلص جزء الشبكة الذي ينطبق عليه معيار PCI DSS."
  },
  "Penetration test": {
   "en": "An authorized, simulated attack by security experts ('ethical hackers') to find weaknesses before real attackers do.",
   "arName": "اختبار الاختراق",
   "ar": "هجوم محاكى ومصرح به يقوم به خبراء أمن (\"مخترقون أخلاقيون\") لاكتشاف نقاط الضعف قبل أن يكتشفها المهاجمون الحقيقيون."
  },
  "Inventory": {
   "en": "A complete, up-to-date list of the bank's assets (hardware, software, etc.).",
   "arName": "قائمة الجرد",
   "ar": "قائمة كاملة ومحدَّثة بأصول البنك (الأجهزة، والبرامج، وغيرها)."
  },
  "In scope": {
   "en": "Included in what PCI DSS applies to: the CDE and anything connected to it or able to affect its security.",
   "arName": "ضمن النطاق",
   "ar": "مشمول بما ينطبق عليه معيار PCI DSS: بيئة CDE وكل ما يتصل بها أو يمكن أن يؤثر على أمنها."
  },
  "Configuration standard": {
   "en": "A written description of the secure way to set up a type of system.",
   "arName": "معيار الإعداد",
   "ar": "وصف مكتوب للطريقة الآمنة لإعداد نوع معين من الأنظمة."
  },
  "Hardening": {
   "en": "Removing unnecessary features and tightening settings to reduce the ways an attacker can get in.",
   "arName": "التحصين",
   "ar": "إزالة الخصائص غير الضرورية وتشديد الإعدادات لتقليل الطرق التي يمكن للمهاجم الدخول منها."
  },
  "CIS Benchmarks": {
   "en": "Free, widely used secure-setup guides published by the Center for Internet Security.",
   "arName": "معايير CIS المرجعية",
   "ar": "أدلة مجانية وواسعة الاستخدام للإعداد الآمن، يصدرها مركز أمن الإنترنت (Center for Internet Security)."
  },
  "Vendor default account": {
   "en": "A built-in account that comes with a product (e.g., 'admin' / 'admin'), whose password is often public.",
   "arName": "الحساب الافتراضي للمصنّع",
   "ar": "حساب مدمج يأتي مع المنتج (مثل admin / admin)، وغالباً ما تكون كلمة مروره معروفة للعامة."
  },
  "Production system": {
   "en": "The live system used for real business, as opposed to a test system.",
   "arName": "نظام الإنتاج",
   "ar": "النظام الفعلي المستخدم في العمل الحقيقي، بخلاف نظام الاختبار."
  },
  "Change management": {
   "en": "The controlled process for making changes to systems safely: document, assess, approve, test.",
   "arName": "إدارة التغيير",
   "ar": "الإجراء المنضبط لإجراء تغييرات على الأنظمة بأمان: التوثيق، والتقييم، والاعتماد، والاختبار."
  },
  "Rollback": {
   "en": "Undoing a change and going back to the previous working state.",
   "arName": "التراجع",
   "ar": "إلغاء تغيير والعودة إلى الحالة السابقة التي كانت تعمل بشكل سليم."
  },
  "Vulnerability": {
   "en": "A weakness in software or a system that an attacker could take advantage of.",
   "arName": "الثغرة",
   "ar": "نقطة ضعف في برنامج أو نظام يمكن للمهاجم استغلالها."
  },
  "CERT": {
   "en": "Computer Emergency Response Team: organizations that publish alerts about new threats and weaknesses (e.g., EG-CERT in Egypt, CISA in the U.S.).",
   "arName": "فريق الاستجابة لطوارئ الحاسب",
   "ar": "جهات تنشر تنبيهات حول التهديدات ونقاط الضعف الجديدة (مثل EG-CERT في مصر، وCISA في الولايات المتحدة)."
  },
  "Risk ranking": {
   "en": "Rating each weakness (e.g., critical, high, medium, low) to decide what to fix first.",
   "arName": "تصنيف المخاطر",
   "ar": "تقييم كل نقطة ضعف (حرجة، عالية، متوسطة، منخفضة) لتحديد ما يجب إصلاحه أولاً."
  },
  "Patch": {
   "en": "An update from the software maker that fixes a problem, often a security weakness.",
   "arName": "التحديث الأمني (الرقعة)",
   "ar": "تحديث من الشركة المصنّعة للبرنامج يُصلح مشكلة، وغالباً ما تكون نقطة ضعف أمنية."
  },
  "Critical vulnerability": {
   "en": "A weakness rated as the most dangerous, which needs fixing first.",
   "arName": "الثغرة الحرجة",
   "ar": "نقطة ضعف مصنفة على أنها الأخطر، ويجب إصلاحها أولاً."
  },
  "Vulnerability scan": {
   "en": "An automated check of systems for known weaknesses.",
   "arName": "فحص الثغرات",
   "ar": "فحص آلي للأنظمة بحثاً عن نقاط الضعف المعروفة."
  },
  "Internal / external scan": {
   "en": "A scan run from inside the bank's network (internal) or from the internet (external).",
   "arName": "الفحص الداخلي / الخارجي",
   "ar": "فحص يُجرى من داخل شبكة البنك (داخلي) أو من الإنترنت (خارجي)."
  },
  "ASV (Approved Scanning Vendor)": {
   "en": "A company approved by the PCI Security Standards Council to perform the required external scans.",
   "arName": "مورد الفحص المعتمد",
   "ar": "شركة معتمدة من مجلس معايير أمن صناعة بطاقات الدفع لإجراء الفحوصات الخارجية المطلوبة."
  },
  "Rescan": {
   "en": "Scanning again to prove that a weakness has really been fixed.",
   "arName": "إعادة الفحص",
   "ar": "الفحص مرة أخرى لإثبات أن نقطة الضعف قد تم إصلاحها فعلاً."
  },
  "Penetration testing methodology": {
   "en": "The written approach for how penetration tests are planned, carried out and reported.",
   "arName": "منهجية اختبار الاختراق",
   "ar": "الأسلوب المكتوب لكيفية تخطيط اختبارات الاختراق وتنفيذها وإعداد تقاريرها."
  },
  "Perimeter": {
   "en": "The boundary of a network, where it connects to other networks such as the internet.",
   "arName": "المحيط",
   "ar": "حدود الشبكة، حيث تتصل بشبكات أخرى مثل الإنترنت."
  },
  "Malware": {
   "en": "Harmful software such as viruses, ransomware and spyware.",
   "arName": "البرمجيات الخبيثة",
   "ar": "برامج ضارة مثل الفيروسات وبرامج الفدية وبرامج التجسس."
  },
  "Anti-malware": {
   "en": "Software that detects and blocks malware (what most people call antivirus).",
   "arName": "مكافحة البرمجيات الخبيثة",
   "ar": "برامج تكتشف البرمجيات الخبيثة وتحجبها (ما يسميه معظم الناس مضاد الفيروسات)."
  },
  "Public-facing web application": {
   "en": "A website or online service anyone on the internet can reach, such as online banking.",
   "arName": "تطبيق الويب العام",
   "ar": "موقع أو خدمة إلكترونية يمكن لأي شخص على الإنترنت الوصول إليها، مثل الخدمات المصرفية عبر الإنترنت."
  },
  "WAF (web application firewall)": {
   "en": "A filter placed in front of a website that inspects its traffic and blocks common web attacks.",
   "arName": "جدار حماية تطبيقات الويب",
   "ar": "مرشِّح يوضع أمام الموقع يفحص حركة البيانات الخاصة به ويحجب هجمات الويب الشائعة."
  },
  "Logging": {
   "en": "Automatically keeping a record of events on a system.",
   "arName": "التسجيل",
   "ar": "الاحتفاظ التلقائي بسجل للأحداث على النظام."
  },
  "Script": {
   "en": "A small piece of code (usually JavaScript) that runs in the customer's web browser when a page loads.",
   "arName": "البرنامج النصي",
   "ar": "جزء صغير من الكود (غالباً JavaScript) يعمل في متصفح العميل عند تحميل الصفحة."
  },
  "Payment page": {
   "en": "The web page where customers type in their card details.",
   "arName": "صفحة الدفع",
   "ar": "صفحة الويب التي يكتب فيها العملاء بيانات بطاقاتهم."
  },
  "Integrity check": {
   "en": "Confirming that something has not been changed without permission.",
   "arName": "التحقق من السلامة",
   "ar": "التأكد من أن شيئاً ما لم يتم تغييره دون إذن."
  },
  "Data retention policy": {
   "en": "Rules on how long each kind of data is kept before it must be deleted.",
   "arName": "سياسة الاحتفاظ بالبيانات",
   "ar": "قواعد تحدد مدة الاحتفاظ بكل نوع من البيانات قبل وجوب حذفه."
  },
  "Secure disposal": {
   "en": "Deleting or destroying data so it cannot be recovered.",
   "arName": "التخلص الآمن",
   "ar": "حذف البيانات أو إتلافها بحيث لا يمكن استرجاعها."
  },
  "Account data": {
   "en": "Cardholder data plus sensitive authentication data.",
   "arName": "بيانات الحساب",
   "ar": "بيانات حامل البطاقة بالإضافة إلى بيانات المصادقة الحساسة."
  },
  "SAD (sensitive authentication data)": {
   "en": "The extra-secret details used to verify a card payment: full magnetic-stripe or chip data, the card security code (CVV) and the PIN.",
   "arName": "بيانات المصادقة الحساسة",
   "ar": "البيانات شديدة السرية المستخدمة للتحقق من عملية الدفع بالبطاقة: بيانات الشريط المغناطيسي أو الشريحة كاملة، ورمز الأمان (CVV)، والرقم السري (PIN)."
  },
  "Authorization": {
   "en": "The moment a card payment is approved or declined.",
   "arName": "التفويض",
   "ar": "اللحظة التي تتم فيها الموافقة على عملية الدفع بالبطاقة أو رفضها."
  },
  "Track data": {
   "en": "The full data stored on the card's magnetic stripe (or the equivalent on the chip).",
   "arName": "بيانات الشريط",
   "ar": "البيانات الكاملة المخزنة على الشريط المغناطيسي للبطاقة (أو ما يعادلها على الشريحة)."
  },
  "CVV": {
   "en": "The 3- or 4-digit security code printed on the card.",
   "arName": "رمز التحقق من البطاقة",
   "ar": "رمز الأمان المكوّن من 3 أو 4 أرقام والمطبوع على البطاقة."
  },
  "PIN": {
   "en": "The secret number the cardholder types to confirm a payment or ATM withdrawal.",
   "arName": "الرقم السري",
   "ar": "الرقم السري الذي يكتبه حامل البطاقة لتأكيد الدفع أو السحب من الصراف الآلي."
  },
  "PAN (primary account number)": {
   "en": "The long card number printed on the front of the card.",
   "arName": "رقم الحساب الأساسي (رقم البطاقة)",
   "ar": "رقم البطاقة الطويل المطبوع على وجه البطاقة."
  },
  "Masking": {
   "en": "Hiding part of a number when it is displayed (e.g., 123456******1234). The stored number is not changed.",
   "arName": "الإخفاء الجزئي",
   "ar": "إخفاء جزء من الرقم عند عرضه (مثل 123456******1234)، دون تغيير الرقم المخزَّن."
  },
  "BIN (bank identification number)": {
   "en": "The first 6 (or 8) digits of a card number, which identify the bank that issued the card.",
   "arName": "رقم تعريف البنك",
   "ar": "أول 6 (أو 8) أرقام من رقم البطاقة، وهي تحدد البنك الذي أصدر البطاقة."
  },
  "Rendered unreadable": {
   "en": "Changed so that anyone who steals the stored data cannot read the real card number.",
   "arName": "جعلها غير قابلة للقراءة",
   "ar": "تغييرها بحيث لا يستطيع من يسرق البيانات المخزنة قراءة رقم البطاقة الحقيقي."
  },
  "Hashing": {
   "en": "A one-way conversion of data into a fixed-length code that cannot be turned back into the original.",
   "arName": "التجزئة",
   "ar": "تحويل أحادي الاتجاه للبيانات إلى رمز بطول ثابت لا يمكن إعادته إلى أصله."
  },
  "Truncation": {
   "en": "Permanently cutting off part of the card number so the full number is never stored.",
   "arName": "الاقتطاع",
   "ar": "حذف جزء من رقم البطاقة بشكل دائم بحيث لا يُخزَّن الرقم الكامل أبداً."
  },
  "Tokenization": {
   "en": "Replacing the card number with a random substitute value (a 'token') that is useless to a thief.",
   "arName": "الترميز البديل",
   "ar": "استبدال رقم البطاقة بقيمة بديلة عشوائية (\"رمز\") لا قيمة لها عند اللص."
  },
  "Encryption": {
   "en": "Scrambling data with a secret key so only someone holding the key can read it.",
   "arName": "التشفير",
   "ar": "بعثرة البيانات باستخدام مفتاح سري بحيث لا يستطيع قراءتها إلا من يملك المفتاح."
  },
  "Cryptographic key": {
   "en": "A secret value used to encrypt and decrypt data. Whoever has the key can read the protected data.",
   "arName": "مفتاح التشفير",
   "ar": "قيمة سرية تُستخدم لتشفير البيانات وفك تشفيرها. ومن يملك المفتاح يستطيع قراءة البيانات المحمية."
  },
  "Key custodian": {
   "en": "A trusted person responsible for managing and protecting cryptographic keys.",
   "arName": "أمين المفاتيح",
   "ar": "شخص موثوق مسؤول عن إدارة مفاتيح التشفير وحمايتها."
  },
  "Strong cryptography": {
   "en": "Encryption based on well-tested, industry-accepted methods and long enough keys (e.g., TLS 1.2 or higher for connections).",
   "arName": "التشفير القوي",
   "ar": "تشفير يعتمد على أساليب مُختبَرة جيداً ومقبولة في القطاع ومفاتيح بطول كافٍ (مثل TLS 1.2 أو أعلى للاتصالات)."
  },
  "Open, public network": {
   "en": "A network the bank doesn't control, such as the internet, public Wi-Fi or mobile networks.",
   "arName": "الشبكة العامة المفتوحة",
   "ar": "شبكة لا يتحكم فيها البنك، مثل الإنترنت أو شبكات الواي فاي العامة أو شبكات الهاتف المحمول."
  },
  "Certificate": {
   "en": "A digital ID card that proves a website or server really is who it claims to be.",
   "arName": "الشهادة الرقمية",
   "ar": "بطاقة هوية رقمية تثبت أن الموقع أو الخادم هو فعلاً من يدّعي أنه هو."
  },
  "TLS": {
   "en": "Transport Layer Security: the technology behind the padlock and 'https' that encrypts data travelling between two systems.",
   "arName": "بروتوكول أمن طبقة النقل",
   "ar": "التقنية التي تقف وراء رمز القفل و\"https\"، وتشفّر البيانات المنتقلة بين نظامين."
  },
  "Audit log": {
   "en": "A time-stamped record of who did what, and when, on a system.",
   "arName": "سجل التدقيق",
   "ar": "سجل مؤرَّخ يوضح من فعل ماذا ومتى على النظام."
  },
  "Security event": {
   "en": "Something that may matter for security, such as a failed login or a blocked connection.",
   "arName": "الحدث الأمني",
   "ar": "أمر قد يكون مهماً من الناحية الأمنية، مثل محاولة دخول فاشلة أو اتصال محجوب."
  },
  "SIEM": {
   "en": "Security Information and Event Management: a tool that collects logs from many systems and analyzes them automatically to spot suspicious activity.",
   "arName": "نظام إدارة المعلومات والأحداث الأمنية",
   "ar": "أداة تجمع السجلات من أنظمة عديدة وتحللها تلقائياً لاكتشاف النشاط المريب."
  },
  "IDS (intrusion detection system)": {
   "en": "A tool that watches network traffic and raises an alert when it sees signs of an attack.",
   "arName": "نظام كشف التسلل",
   "ar": "أداة تراقب حركة الشبكة وتطلق تنبيهاً عند رصد علامات هجوم."
  },
  "IPS (intrusion prevention system)": {
   "en": "Like an IDS, but it can also block the suspected attack automatically.",
   "arName": "نظام منع التسلل",
   "ar": "مثل نظام كشف التسلل، لكنه يستطيع أيضاً حجب الهجوم المشتبه به تلقائياً."
  },
  "File integrity monitoring (FIM)": {
   "en": "A tool that detects changes to important files by comparing them with a known good version, and alerts if something changed unexpectedly.",
   "arName": "مراقبة سلامة الملفات",
   "ar": "أداة تكتشف التغييرات في الملفات المهمة بمقارنتها بنسخة سليمة معروفة، وتنبّه عند حدوث تغيير غير متوقع."
  },
  "Critical files": {
   "en": "System, configuration and application files whose unauthorized change could signal an attack.",
   "arName": "الملفات الحرجة",
   "ar": "ملفات النظام والإعدادات والتطبيقات التي قد يشير تغييرها دون إذن إلى هجوم."
  },
  "Incident": {
   "en": "An event that harms, or threatens, the security of the bank's systems or data.",
   "arName": "الحادث",
   "ar": "حدث يضر بأمن أنظمة البنك أو بياناته، أو يهدده."
  },
  "Incident response plan": {
   "en": "The written playbook for what to do during a security incident.",
   "arName": "خطة الاستجابة للحوادث",
   "ar": "دليل العمل المكتوب لما يجب فعله أثناء حادث أمني."
  },
  "Containment": {
   "en": "Stopping an incident from spreading or causing more damage.",
   "arName": "الاحتواء",
   "ar": "إيقاف انتشار الحادث أو منعه من التسبب في مزيد من الضرر."
  },
  "Card brands": {
   "en": "The payment networks such as Visa, Mastercard and American Express.",
   "arName": "شركات البطاقات",
   "ar": "شبكات الدفع مثل فيزا وماستركارد وأمريكان إكسبريس."
  },
  "Acquirer": {
   "en": "The bank that processes card payments on behalf of merchants (shops).",
   "arName": "البنك المحصِّل",
   "ar": "البنك الذي يعالج مدفوعات البطاقات نيابةً عن التجار (المتاجر)."
  },
  "Tabletop exercise": {
   "en": "A practice session where the team talks through a pretend incident step by step to test the plan.",
   "arName": "تمرين المحاكاة النظري",
   "ar": "جلسة تدريبية يناقش فيها الفريق حادثاً افتراضياً خطوة بخطوة لاختبار الخطة."
  },
  "Backup": {
   "en": "A copy of data kept separately so it can be restored if the original is lost, damaged or encrypted by ransomware.",
   "arName": "النسخة الاحتياطية",
   "ar": "نسخة من البيانات محفوظة بشكل منفصل لاستعادتها إذا فُقدت النسخة الأصلية أو تلفت أو شفّرتها برامج الفدية."
  },
  "Restoration": {
   "en": "Bringing data or systems back from a backup.",
   "arName": "الاستعادة",
   "ar": "إعادة البيانات أو الأنظمة من نسخة احتياطية."
  },
  "TPSP (third-party service provider)": {
   "en": "An outside company that provides services to the bank, such as cloud hosting, payment processing or IT support.",
   "arName": "مقدم الخدمة من طرف خارجي",
   "ar": "شركة خارجية تقدم خدمات للبنك، مثل الاستضافة السحابية أو معالجة المدفوعات أو الدعم الفني."
  },
  "Written agreement": {
   "en": "A formal contract signed by both parties.",
   "arName": "الاتفاقية المكتوبة",
   "ar": "عقد رسمي موقَّع من الطرفين."
  },
  "Compliance status": {
   "en": "Whether an organization currently meets the rules. For PCI DSS this is usually shown by an Attestation of Compliance (AOC).",
   "arName": "حالة الامتثال",
   "ar": "ما إذا كانت الجهة تستوفي القواعد حالياً. وفي معيار PCI DSS يُثبت ذلك عادةً بشهادة الامتثال (AOC)."
  },
  "AOC (Attestation of Compliance)": {
   "en": "The official PCI DSS document that summarizes an assessment and confirms whether the organization is compliant.",
   "arName": "شهادة الامتثال",
   "ar": "الوثيقة الرسمية لمعيار PCI DSS التي تلخص التقييم وتؤكد ما إذا كانت الجهة ممتثلة."
  },
  "Responsibility matrix": {
   "en": "A table showing which party (the bank, the vendor, or both) handles each requirement.",
   "arName": "مصفوفة المسؤوليات",
   "ar": "جدول يوضح الطرف (البنك، أو المورد، أو كلاهما) المسؤول عن كل متطلب."
  }
 },
 "domainsAr": {
  "Governance, Policy & Awareness": "الحوكمة والسياسات والتوعية",
  "Access Control & Identity Management": "التحكم في الوصول وإدارة الهوية",
  "Physical Security": "الأمن المادي",
  "Network & Infrastructure Security": "أمن الشبكات والبنية التحتية",
  "Asset & Configuration Management": "إدارة الأصول والإعدادات",
  "Vulnerability & Threat Management": "إدارة الثغرات والتهديدات",
  "Data Protection & Encryption": "حماية البيانات والتشفير",
  "Logging & Monitoring": "التسجيل والمراقبة",
  "Incident Response & Business Continuity": "الاستجابة للحوادث واستمرارية الأعمال",
  "Vendor & Supply Chain Risk": "مخاطر الموردين وسلسلة الإمداد"
 },
 "sources": [
  {
   "name": "Payment Card Industry Data Security Standard: Requirements and Testing Procedures",
   "short": "PCI DSS v4.0.1",
   "version": "v4.0.1, June 2024",
   "url": "https://www.pcisecuritystandards.org/document_library"
  },
  {
   "name": "The NIST Cybersecurity Framework (CSF) 2.0",
   "short": "NIST CSF 2.0",
   "version": "NIST CSWP 29, February 26, 2024",
   "url": "https://doi.org/10.6028/NIST.CSWP.29"
  }
 ]
};
