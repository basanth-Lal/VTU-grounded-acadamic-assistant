export interface VTUModule {
  moduleNumber: number;
  title: string;
  hours: number;
  syllabusTopics: string[];
  repetitiveQuestions: {
    question: string;
    marks: number;
    bloomLevel: 'L1' | 'L2' | 'L3' | 'L4';
    frequency: 'Very High' | 'High' | 'Medium';
    rubricPreview: string;
    examinerTrap: string;
  }[];
  keyDerivations: string[];
  passingPackagePriority: string;
  distinctionEdgeCases: string;
}

export interface VTUSubject {
  id: string;
  code: string;
  name: string;
  scheme: '2022 Scheme' | '2021 Scheme' | '2018 Scheme';
  semester: number;
  credits: number;
  cieMarks: number;
  seeMarks: number;
  description: string;
  textbooks: string[];
  passingThreshold: number; // 35 in SEE
  modules: VTUModule[];
  pyqs: VTUPaper[];
  drills: VTUDrillQuestion[];
}

export interface VTUPaperQuestion {
  qNum: string; // e.g. "1.a", "1.b", "2.a"
  text: string;
  marks: number;
  bloomLevel: string;
  co: string;
  modelAnswer: string;
  marksRubric: { step: string; marks: number }[];
  examinerTips: string;
}

export interface VTUPaper {
  id: string;
  session: string; // e.g. "Dec 2023 / Jan 2024" or "June / July 2024"
  scheme: string;
  subjectCode: string;
  timeAllowed: string;
  maxMarks: number;
  modulePairs: {
    moduleNum: number;
    choiceA: VTUPaperQuestion[];
    choiceB: VTUPaperQuestion[];
  }[];
}

export interface VTUDrillQuestion {
  id: string;
  subjectId: string;
  moduleNum: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  vtuReference: string;
  bloomLevel: string;
}

export const VTU_SUBJECTS: VTUSubject[] = [
  {
    id: 'bcs502',
    code: 'BCS502',
    name: 'Computer Networks',
    scheme: '2022 Scheme',
    semester: 5,
    credits: 4,
    cieMarks: 50,
    seeMarks: 100,
    description: 'Core 5th semester computer engineering subject covering the Internet protocol stack, Application layer protocols, Transport layer congestion control, Network layer subnetting & routing, and Link layer framing & MAC protocols.',
    textbooks: [
      'James F. Kurose and Keith W. Ross, "Computer Networking: A Top-Down Approach", 7th/8th Edition, Pearson Education.',
      'Andrew S. Tanenbaum and David J. Wetherall, "Computer Networks", 5th Edition, Pearson Education.',
      'Behrouz A. Forouzan, "Data Communications and Networking", 5th Edition, McGraw-Hill.'
    ],
    passingThreshold: 35,
    modules: [
      {
        moduleNumber: 1,
        title: 'Introduction to Computer Networks & Physical Layer',
        hours: 10,
        syllabusTopics: [
          'Overview of the Internet: Nuts-and-bolts description and services description',
          'Network Edge: End systems, Access networks (DSL, Cable, FTTH, 5G, Wi-Fi)',
          'Network Core: Packet switching (Store-and-forward, Queuing delay, Packet loss) vs Circuit switching (FDM vs TDM)',
          'Performance Metrics: Processing delay, Queuing delay, Transmission delay (L/R), Propagation delay (d/s), Throughput, Bandwidth-Delay Product (BDP)',
          'Protocol Layering: OSI 7-layer reference model vs TCP/IP 5-layer model, Encapsulation and Decapsulation'
        ],
        repetitiveQuestions: [
          {
            question: 'Explain the OSI 7-Layer Reference Model. Describe the primary functionalities of each layer and compare it with the TCP/IP Protocol Architecture.',
            marks: 10,
            bloomLevel: 'L2',
            frequency: 'Very High',
            rubricPreview: 'Neat 7-layer diagram: 2M | Functionality of 7 layers (Physical to Application): 5M | TCP/IP comparison mapping: 3M',
            examinerTrap: 'Students often confuse Presentation (encryption/compression) and Session (dialogue control) functions or swap Network and Transport layers.'
          },
          {
            question: 'Derive the total nodal delay in packet-switched networks. Explain nodal processing, queuing delay, transmission delay, and propagation delay with mathematical formulas.',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Total delay formula d_nodal = d_proc + d_queue + d_trans + d_prop: 2M | Explanation of each component: 4M | Formulas for d_trans = L/R and d_prop = d/s: 2M',
            examinerTrap: 'Confusing transmission delay (packet length L / link bandwidth R) with propagation delay (distance d / propagation speed s). Evaluators check units strictly!'
          },
          {
            question: 'Compare Packet Switching and Circuit Switching. Explain Frequency Division Multiplexing (FDM) and Time Division Multiplexing (TDM) with diagrams.',
            marks: 8,
            bloomLevel: 'L2',
            frequency: 'High',
            rubricPreview: 'Comparison table (Resource reservation, Bandwidth utilization, Setup delay): 4M | FDM & TDM diagrams and explanations: 4M',
            examinerTrap: 'Always state that packet switching supports statistical multiplexing and bursty data traffic better than circuit switching.'
          }
        ],
        keyDerivations: [
          'Total nodal delay formula: d_nodal = d_proc + d_queue + (L/R) + (d/s)',
          'Bandwidth-Delay Product: BDP = R * d_prop (number of bits in flight)',
          'Queuing delay traffic intensity ratio: I = L*a / R'
        ],
        passingPackagePriority: 'OSI vs TCP/IP 7-layer comparison + Nodal delays mathematical formula (L/R vs d/s). Guaranteed 14-16 marks!',
        distinctionEdgeCases: 'Statistical multiplexing probability calculation for N concurrent users over link capacity C using Binomial distribution.'
      },
      {
        moduleNumber: 2,
        title: 'Application Layer & Socket Programming',
        hours: 10,
        syllabusTopics: [
          'Principles of Network Applications: Client-Server vs P2P architectures',
          'Web and HTTP: HTTP/1.0 vs HTTP/1.1 Persistent with pipelining, HTTP/2, HTTP Request/Response message formats, Cookies, Web Caching (Proxy servers, Conditional GET)',
          'Domain Name System (DNS): Services, Distributed hierarchical database (Root, TLD, Authoritative, Local DNS), Iterative vs Recursive DNS queries, DNS Resource Records (A, NS, CNAME, MX)',
          'Electronic Mail: SMTP, Mail Message Formats (MIME), Mail Access Protocols (POP3 vs IMAP), Comparison of SMTP with HTTP',
          'Socket Programming: Socket API, TCP Client-Server socket programming sequence, UDP Socket programming'
        ],
        repetitiveQuestions: [
          {
            question: 'Explain the working of DNS. Illustrate Iterative Query resolution and Recursive Query resolution with sequence diagrams. List any 4 types of DNS Resource Records.',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'DNS role & hierarchy: 2M | Recursive query message flow: 3M | Iterative query message flow: 3M | RR types (A, NS, CNAME, MX): 2M',
            examinerTrap: 'Failing to clearly mark arrow directions between Local DNS Server, Root Server, TLD Server, and Authoritative Server.'
          },
          {
            question: 'Differentiate between Persistent and Non-Persistent HTTP connections. Illustrate Round Trip Time (RTT) timing diagrams for fetching a web page containing 3 objects.',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Non-persistent RTT calculation (2 RTT per object): 3M | Persistent RTT calculation (1 RTT total or pipelined): 3M | Timing diagram: 2M',
            examinerTrap: 'Do not forget the initial 3-way handshake RTT before requesting the base HTML file.'
          },
          {
            question: 'Write the system call sequence for TCP Client and TCP Server socket programming in C/Python. Explain socket(), bind(), listen(), accept(), connect().',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'High',
            rubricPreview: 'Client-server interaction flow diagram: 3M | Server system calls explanation: 3M | Client system calls: 2M',
            examinerTrap: 'Omitting listen() and accept() in server sequence, or mixing up connect() as a server function.'
          }
        ],
        keyDerivations: [
          'Non-persistent HTTP response time: Total = 2*RTT_0 + 2*N*RTT_obj',
          'Persistent HTTP with pipelining: Total = 2*RTT_0 + RTT_obj',
          'DNS Resource Record tuple: (Name, Value, Type, TTL)'
        ],
        passingPackagePriority: 'Iterative vs Recursive DNS queries diagram + Persistent vs Non-Persistent HTTP RTT calculation.',
        distinctionEdgeCases: 'HTTP/2 frame multiplexing over single TCP connection and Conditional GET (If-Modified-Since with 304 Not Modified).'
      },
      {
        moduleNumber: 3,
        title: 'Transport Layer & Congestion Control',
        hours: 10,
        syllabusTopics: [
          'Transport Layer Services: Multiplexing and Demultiplexing, Connectionless vs Connection-oriented transport',
          'User Datagram Protocol (UDP): UDP Segment structure, Checksum calculation (1s complement addition)',
          'Principles of Reliable Data Transfer: rdt 1.0, rdt 2.0 (bit errors, ACKs/NAKs), rdt 2.1 (sequence numbers), rdt 2.2 (NAK-free), rdt 3.0 (loss with timer)',
          'Pipelined Protocols: Go-Back-N (GBN) vs Selective Repeat (SR), Window size constraints (SWS + RWS <= 2^k)',
          'Transmission Control Protocol (TCP): Segment structure, Sequence and ACK numbers, Round-Trip Time estimation (SRTT, DevRTT, RTO), TCP Connection Management (3-Way Handshake, 4-Way Teardown)',
          'TCP Flow Control: Receiver Window (rwnd) advertisement',
          'TCP Congestion Control: AIMD, Slow Start, Congestion Avoidance, Fast Retransmit (3 duplicate ACKs), Fast Recovery, Tahoe vs Reno'
        ],
        repetitiveQuestions: [
          {
            question: 'Explain TCP Congestion Control mechanism. Draw the Congestion Window (cwnd) vs Transmission Round graph and explain Slow Start, Congestion Avoidance, Fast Retransmit, and Fast Recovery.',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'cwnd vs round graph with ssthresh threshold: 3M | Slow start exponential growth (cwnd=cwnd*2): 2.5M | Congestion avoidance linear growth (AIMD): 2.5M | Fast retransmit on 3 duplicate ACKs: 2M',
            examinerTrap: 'Must distinguish between Timeout (cwnd resets to 1 MSS, ssthresh = cwnd/2) and 3 Duplicate ACKs (Fast Recovery in TCP Reno cwnd drops to ssthresh + 3 MSS).'
          },
          {
            question: 'Explain TCP 3-Way Handshake for connection establishment and 4-way handshake for connection teardown with sequence numbers and timing diagrams.',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: '3-way establishment diagram (SYN, SYN+ACK, ACK): 4M | 4-way teardown diagram (FIN, ACK, FIN, ACK) with TIME_WAIT: 4M',
            examinerTrap: 'Explain why the client enters TIME_WAIT state (2*MSL) during teardown.'
          },
          {
            question: 'Compare Go-Back-N (GBN) and Selective Repeat (SR) pipelined protocols. Derive maximum sender and receiver window sizes for k-bit sequence numbers.',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'GBN vs SR comparison table: 3M | GBN window constraint W_s <= 2^k - 1: 2.5M | SR window constraint W_s + W_r <= 2^k => W <= 2^(k-1): 2.5M',
            examinerTrap: 'In Selective Repeat, if window size > 2^(k-1), duplicate packets are incorrectly accepted as new packets. Must illustrate this ambiguity.'
          }
        ],
        keyDerivations: [
          'TCP RTT Estimation: EstimatedRTT = (1 - alpha)*EstimatedRTT + alpha*SampleRTT (alpha = 0.125)',
          'Timeout Interval: RTO = EstimatedRTT + 4*DevRTT',
          'Selective Repeat Window Size Proof: SWS = RWS = 2^(k-1)'
        ],
        passingPackagePriority: 'TCP Congestion Control graph (Slow Start + AIMD) + 3-Way Handshake connection diagram.',
        distinctionEdgeCases: 'TCP SYN Flood denial-of-service attack prevention using SYN Cookies without allocating server TCB memory.'
      },
      {
        moduleNumber: 4,
        title: 'Network Layer: Data Plane & Control Plane',
        hours: 10,
        syllabusTopics: [
          'Network Layer Overview: Forwarding (Data plane) vs Routing (Control plane), Software-Defined Networking (SDN) concepts',
          'Router Architecture: Input ports, Switching fabrics (Memory, Bus, Crossbar), Output ports, HOL blocking',
          'Internet Protocol (IP): IPv4 Datagram format, IPv4 Addressing, Classless Inter-Domain Routing (CIDR), Subnetting & Supernetting numericals',
          'Network Address Translation (NAT): Operation, NAT translation table, Port forwarding, UPnP',
          'Dynamic Host Configuration Protocol (DHCP): DORA process (Discover, Offer, Request, ACK)',
          'IPv6 Protocol: IPv6 Datagram format, Transition from IPv4 to IPv6 (Dual stack, Tunneling)',
          'Routing Algorithms: Link-State (Dijkstra\'s algorithm, OSPF), Distance Vector (Bellman-Ford equation, Count-to-Infinity problem, Split Horizon, BGP)'
        ],
        repetitiveQuestions: [
          {
            question: 'An organization is granted the block 200.16.0.0/24. The organization requires 4 subnets: Subnet 1: 60 hosts, Subnet 2: 60 hosts, Subnet 3: 30 hosts, Subnet 4: 30 hosts. Find the subnet mask, network address, and usable IP address range for each subnet.',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Subnet 1 (/26, 64 IPs, net 200.16.0.0): 2.5M | Subnet 2 (/26, net 200.16.0.64): 2.5M | Subnet 3 (/27, 32 IPs, net 200.16.0.128): 2.5M | Subnet 4 (/27, net 200.16.0.160): 2.5M',
            examinerTrap: 'First address is Network ID and last address is Directed Broadcast Address. Neither can be assigned to a host!'
          },
          {
            question: 'Apply Dijkstra\'s Link-State routing algorithm to find the shortest path from source node u to all other nodes in a given 6-node weighted network. Show step-by-step tabular trace.',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Dijkstra initialization: 2M | Tabular trace (Step, N\', D(v),p(v) for all nodes): 6M | Final shortest path tree from source: 2M',
            examinerTrap: 'Always update predecessor node p(v) alongside distance D(v) in each step column.'
          },
          {
            question: 'Explain Distance Vector routing algorithm based on Bellman-Ford equation: d_x(y) = min_v { c(x, v) + d_v(y) }. Explain the Count-to-Infinity problem and how Split Horizon with Poison Reverse mitigates it.',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Bellman-Ford equation & routing table updates: 3M | Count-to-infinity loop example: 3M | Split horizon with poison reverse explanation: 2M',
            examinerTrap: 'Poison reverse sets distance to infinity (c = 16 or infinity) when advertising back to the neighbor routed through.'
          }
        ],
        keyDerivations: [
          'Bellman-Ford equation: D_x(y) = min_v { c(x, v) + D_v(y) }',
          'Subnet host capacity formula: Number of usable hosts = 2^(32 - prefix_length) - 2',
          'Dijkstra\'s algorithm complexity: O(V^2) or O(E + V log V) with Min-Heap'
        ],
        passingPackagePriority: 'Dijkstra Link-State tabular algorithm + CIDR Subnetting numerical (Subnet mask & IP range).',
        distinctionEdgeCases: 'BGP Path Attributes (AS-PATH, NEXT-HOP) and route selection policy rules (Local preference, shortest AS-PATH, MED).'
      },
      {
        moduleNumber: 5,
        title: 'Link Layer, LANs & Multiple Access Protocols',
        hours: 10,
        syllabusTopics: [
          'Link Layer Services: Framing, Link access, Reliable delivery, Flow control, Error detection and correction',
          'Error Detection & Correction: Parity bits (2D parity), Internet Checksum, Cyclic Redundancy Check (CRC) Polynomial division',
          'Multiple Access Protocols: Channel Partitioning (TDMA, FDMA, CDMA), Random Access (Pure ALOHA, Slotted ALOHA, CSMA, CSMA/CD with Binary Exponential Backoff, CSMA/CA), Taking-Turns protocols (Polling, Token passing)',
          'Link Layer Addressing: MAC Addresses, Address Resolution Protocol (ARP: ARP Request broadcast, ARP Reply unicast, ARP Cache)',
          'Ethernet: IEEE 802.3 Frame format, Manchester encoding',
          'Link-Layer Switches: Self-learning and filtering, Comparison of Switches vs Routers'
        ],
        repetitiveQuestions: [
          {
            question: 'Explain Cyclic Redundancy Check (CRC) error detection. Consider a 7-bit data block 1010011 and generator polynomial G(x) = x^4 + x^2 + 1. Determine the transmitted codeword. Show how the receiver detects an error if the 3rd bit from right is inverted.',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Convert G(x) to binary 10101: 2M | Append 4 zeros and binary modulo-2 division: 4M | Codeword formation: 2M | Receiver syndrome division detecting non-zero remainder: 2M',
            examinerTrap: 'Degree of G(x) determines number of appended zeros. x^4 means append 4 zeros, not 5!'
          },
          {
            question: 'Explain Carrier Sense Multiple Access with Collision Detection (CSMA/CD). Describe the Binary Exponential Backoff algorithm used in Ethernet.',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'CSMA/CD working & collision detection: 3M | Binary exponential backoff range [0, 2^k - 1] * 51.2 us: 3M | Abort after 16 collisions: 2M',
            examinerTrap: 'Explain why frame transmission time must be >= 2 * propagation delay for collision detection to succeed.'
          },
          {
            question: 'Derive the maximum efficiency (throughput) of Pure ALOHA and Slotted ALOHA. Plot Throughput S vs Offered Load G.',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Pure ALOHA derivation S = G * e^(-2G) (Max 18.4% at G=0.5): 3M | Slotted ALOHA derivation S = G * e^(-G) (Max 36.8% at G=1.0): 3M | Graphical plot: 2M',
            examinerTrap: 'Vulnerable period is 2*T_fr for Pure ALOHA and T_fr for Slotted ALOHA. Must explain the vulnerable window.'
          }
        ],
        keyDerivations: [
          'Slotted ALOHA Throughput: S = G * e^(-G), Max = 1/e = 36.8%',
          'Pure ALOHA Throughput: S = G * e^(-2G), Max = 1/(2e) = 18.4%',
          'Minimum Frame Size in CSMA/CD: L_min = 2 * R * d_prop'
        ],
        passingPackagePriority: 'CRC Polynomial Division numerical + Pure ALOHA vs Slotted ALOHA throughput derivation.',
        distinctionEdgeCases: 'Self-learning switch table poisoning, Spanning Tree Protocol (STP) BPDU exchange to prevent broadcast storms.'
      }
    ],
    pyqs: [
      {
        id: 'bcs502-jan2024',
        session: 'Jan / Feb 2024 (2022 Scheme)',
        scheme: '2022 Scheme',
        subjectCode: 'BCS502',
        timeAllowed: '3 Hours',
        maxMarks: 100,
        modulePairs: [
          {
            moduleNum: 1,
            choiceA: [
              {
                qNum: '1.a',
                text: 'Explain the OSI Reference Model. Describe the duties of the Transport layer and Network layer.',
                marks: 8,
                bloomLevel: 'L2',
                co: 'CO1',
                modelAnswer: 'OSI 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application. Network layer provides host-to-host logical communication, routing, and logical addressing. Transport layer provides process-to-process communication, multiplexing, segment ordering, and reliable transfer.',
                marksRubric: [{ step: '7-Layer diagram', marks: 2 }, { step: 'Network layer functions', marks: 3 }, { step: 'Transport layer functions', marks: 3 }],
                examinerTips: 'Always mention that Transport layer header contains port numbers and Network layer header contains IP addresses.'
              },
              {
                qNum: '1.b',
                text: 'A packet of length 1500 bytes is transmitted over a 100 Mbps link of length 2000 km. The propagation speed is 2 * 10^8 m/s. Calculate transmission delay, propagation delay, and total nodal delay assuming processing and queuing delays are zero.',
                marks: 8,
                bloomLevel: 'L3',
                co: 'CO1',
                modelAnswer: 'd_trans = L / R = (1500 * 8 bits) / (100 * 10^6 bps) = 12000 / 10^8 = 0.12 ms (120 microseconds). d_prop = d / s = (2000 * 10^3 m) / (2 * 10^8 m/s) = 10 ms. Total delay = 0.12 ms + 10 ms = 10.12 ms.',
                marksRubric: [{ step: 'Transmission delay calculation', marks: 3 }, { step: 'Propagation delay calculation', marks: 3 }, { step: 'Total delay with units', marks: 2 }],
                examinerTips: 'Watch byte-to-bit conversion (multiply 1500 by 8 bits). Evaluators cut 2 marks if units are omitted.'
              },
              {
                qNum: '1.c',
                text: 'Explain Packet Switching with store-and-forward mechanism. How does it differ from Circuit Switching?',
                marks: 4,
                bloomLevel: 'L2',
                co: 'CO1',
                modelAnswer: 'Packets must be completely received at router before being forwarded onto outbound link (store-and-forward). Differences: Circuit switching reserves dedicated end-to-end resources (guaranteed bandwidth, call setup), while packet switching uses statistical multiplexing without reservation.',
                marksRubric: [{ step: 'Store-and-forward principle', marks: 2 }, { step: 'Differences table', marks: 2 }],
                examinerTips: 'State that packet switching accommodates bursty traffic without reservation overhead.'
              }
            ],
            choiceB: [
              {
                qNum: '2.a',
                text: 'Explain FDM and TDM with neat diagrams. Compare their resource allocation characteristics.',
                marks: 8,
                bloomLevel: 'L2',
                co: 'CO1',
                modelAnswer: 'Frequency Division Multiplexing divides link frequency spectrum into frequency bands. Time Division Multiplexing divides time into fixed-duration frames and time slots. FDM runs continuously at fractional frequency; TDM runs intermittently at full bandwidth.',
                marksRubric: [{ step: 'FDM diagram & explanation', marks: 3 }, { step: 'TDM diagram & explanation', marks: 3 }, { step: 'Comparison', marks: 2 }],
                examinerTips: 'Draw frequency vs time axis clearly for both techniques.'
              },
              {
                qNum: '2.b',
                text: 'Explain the 5-layer Internet Protocol Stack (TCP/IP). Illustrate the encapsulation and decapsulation process.',
                marks: 12,
                bloomLevel: 'L2',
                co: 'CO1',
                modelAnswer: 'Layers: Application (Message), Transport (Segment), Network (Datagram), Link (Frame), Physical (Bits). Illustrate encapsulation: Host app data gets TCP header, then IP header, then Ethernet frame header and trailer, passed across physical link, decapsulated at destination.',
                marksRubric: [{ step: '5 layers explanation', marks: 5 }, { step: 'Encapsulation block diagram', marks: 5 }, { step: 'PDU names (message, segment, datagram, frame, bits)', marks: 2 }],
                examinerTips: 'Must name each layer\'s PDU: Message -> Segment -> Datagram -> Frame -> Bits.'
              }
            ]
          },
          {
            moduleNum: 3,
            choiceA: [
              {
                qNum: '5.a',
                text: 'Explain TCP Congestion Control with a neat graph showing Slow Start, Congestion Avoidance, Fast Retransmit, and Fast Recovery.',
                marks: 10,
                bloomLevel: 'L3',
                co: 'CO3',
                modelAnswer: 'TCP Congestion Control maintains cwnd. Slow Start doubles cwnd every RTT until ssthresh. Congestion Avoidance increments cwnd by 1 MSS per RTT (linear). Timeout sets ssthresh = cwnd/2 and cwnd = 1 MSS. 3 Duplicate ACKs trigger Fast Retransmit (retransmit missing segment) and Fast Recovery (TCP Reno sets cwnd = ssthresh + 3 MSS).',
                marksRubric: [{ step: 'cwnd graph with phases', marks: 3 }, { step: 'Slow Start & Congestion Avoidance', marks: 3 }, { step: 'Fast Retransmit & 3 dup ACKs', marks: 2 }, { step: 'Timeout vs Dup ACK handling', marks: 2 }],
                examinerTips: 'Indicate ssthresh line clearly on graph. Differentiate TCP Tahoe vs TCP Reno.'
              },
              {
                qNum: '5.b',
                text: 'Explain TCP 3-Way Handshake connection establishment and connection release with sequence diagrams.',
                marks: 10,
                bloomLevel: 'L3',
                co: 'CO3',
                modelAnswer: 'Client sends SYN (seq=x). Server replies SYN-ACK (seq=y, ack=x+1). Client sends ACK (ack=y+1). Connection teardown: Host sends FIN (seq=u). Other host sends ACK (ack=u+1), later sends FIN (seq=v). First host sends ACK (ack=v+1) and enters TIME_WAIT (2*MSL).',
                marksRubric: [{ step: '3-Way establishment sequence diagram', marks: 5 }, { step: '4-Way teardown sequence diagram', marks: 4 }, { step: 'TIME_WAIT explanation', marks: 1 }],
                examinerTips: 'Explicitly show sequence and acknowledgment numbers incrementing by 1.'
              }
            ],
            choiceB: [
              {
                qNum: '6.a',
                text: 'Compare Go-Back-N and Selective Repeat protocols with sliding window mechanisms and sequence numbers.',
                marks: 10,
                bloomLevel: 'L3',
                co: 'CO3',
                modelAnswer: 'GBN has Sender Window N, Receiver Window 1; uses cumulative ACK; discards out-of-order packets and retransmits all packets in window on timeout. SR has Sender Window N, Receiver Window N; uses individual ACK; buffers out-of-order packets; retransmits only timed-out packet. Window size: GBN <= 2^k - 1; SR <= 2^(k-1).',
                marksRubric: [{ step: 'GBN working & window', marks: 3 }, { step: 'SR working & individual ACKs', marks: 3 }, { step: 'Window size derivations', marks: 3 }, { step: 'Summary comparison table', marks: 1 }],
                examinerTips: 'Explain the Selective Repeat sequence number overlap condition when SWS > 2^(k-1).'
              },
              {
                qNum: '6.b',
                text: 'Explain UDP Segment Structure. Compute the Internet Checksum for the following two 16-bit words: 11100110 01100100 and 11010101 01010101.',
                marks: 10,
                bloomLevel: 'L3',
                co: 'CO3',
                modelAnswer: 'UDP Header has 4 fields (8 bytes): Source Port (16b), Destination Port (16b), Length (16b), Checksum (16b). Binary addition: 11100110 01100100 + 11010101 01010101 = (1) 10111011 10111001. Wrap around carry 1: 10111011 10111010. 1\'s complement checksum: 01000100 01000101.',
                marksRubric: [{ step: 'UDP header fields diagram', marks: 4 }, { step: 'Binary addition with carry wrap', marks: 3 }, { step: 'Final 1\'s complement checksum', marks: 3 }],
                examinerTips: 'Remember to add the overflow carry bit back to the LSB (end-around carry).'
              }
            ]
          }
        ]
      }
    ],
    drills: [
      {
        id: 'cn1',
        subjectId: 'bcs502',
        moduleNum: 1,
        question: 'Which delay in a packet-switched network depends directly on packet length L and link transmission rate R?',
        options: ['Processing Delay', 'Queuing Delay', 'Transmission Delay (L/R)', 'Propagation Delay (d/s)'],
        correctIndex: 2,
        explanation: 'Transmission delay is the time required to push all packet bits onto the wire, calculated as d_trans = L / R.',
        vtuReference: 'BCS502 Module 1 - Nodal Delays',
        bloomLevel: 'L1'
      },
      {
        id: 'cn2',
        subjectId: 'bcs502',
        moduleNum: 2,
        question: 'Which DNS Resource Record (RR) type maps a mail server hostname to a domain name?',
        options: ['Type A', 'Type NS', 'Type CNAME', 'Type MX'],
        correctIndex: 3,
        explanation: 'Type MX (Mail Exchange) specifies the mail server responsible for accepting emails on behalf of a domain name.',
        vtuReference: 'BCS502 Module 2 - DNS Resource Records',
        bloomLevel: 'L1'
      },
      {
        id: 'cn3',
        subjectId: 'bcs502',
        moduleNum: 3,
        question: 'In TCP Reno Congestion Control, what action is triggered upon receiving 3 duplicate ACKs?',
        options: ['cwnd drops to 1 MSS immediately', 'Fast Retransmit & cwnd sets to ssthresh + 3 MSS (Fast Recovery)', 'Connection terminates', 'Slow Start restarts from 0'],
        correctIndex: 1,
        explanation: '3 Duplicate ACKs indicate segment loss without catastrophic network collapse; TCP Reno executes Fast Retransmit and enters Fast Recovery, avoiding slow start from 1 MSS.',
        vtuReference: 'BCS502 Module 3 - TCP Congestion Control',
        bloomLevel: 'L2'
      },
      {
        id: 'cn4',
        subjectId: 'bcs502',
        moduleNum: 4,
        question: 'For the CIDR prefix 192.168.10.0/27, how many assignable host IP addresses exist?',
        options: ['32', '30', '62', '14'],
        correctIndex: 1,
        explanation: 'Host bits = 32 - 27 = 5. Total addresses = 2^5 = 32. Subtracting Network ID and Broadcast IP gives 32 - 2 = 30 usable host IPs.',
        vtuReference: 'BCS502 Module 4 - CIDR Subnetting',
        bloomLevel: 'L3'
      },
      {
        id: 'cn5',
        subjectId: 'bcs502',
        moduleNum: 5,
        question: 'What is the maximum theoretical channel efficiency of Slotted ALOHA under optimal offered load?',
        options: ['18.4% (1/2e)', '36.8% (1/e)', '50.0%', '100%'],
        correctIndex: 1,
        explanation: 'For Slotted ALOHA, throughput S = G * e^(-G). Differentiating yields maximum throughput at G = 1, giving S_max = 1/e = 0.368 (36.8%).',
        vtuReference: 'BCS502 Module 5 - Multiple Access Protocols',
        bloomLevel: 'L2'
      }
    ]
  },
  {
    id: 'bcs503',
    code: 'BCS503',
    name: 'Database Management Systems',
    scheme: '2022 Scheme',
    semester: 5,
    credits: 4,
    cieMarks: 50,
    seeMarks: 100,
    description: 'Foundational 5th semester database systems course: 3-schema architecture, ER/EER data modeling, Relational Algebra, SQL queries & triggers, Normalization (1NF to BCNF), and Transaction concurrency control (ACID, 2PL).',
    textbooks: [
      'Ramez Elmasri and Shamkant B. Navathe, "Fundamentals of Database Systems", 7th Edition, Pearson Education.',
      'Abraham Silberschatz, Henry F. Korth, S. Sudarshan, "Database System Concepts", 6th/7th Edition, McGraw-Hill.',
      'Raghu Ramakrishnan and Johannes Gehrke, "Database Management Systems", 3rd Edition, McGraw-Hill.'
    ],
    passingThreshold: 35,
    modules: [
      {
        moduleNumber: 1,
        title: 'Databases, Architecture & Entity-Relationship (ER) Modeling',
        hours: 10,
        syllabusTopics: [
          'Introduction: Database approach vs File processing, Characteristics of database approach, Actors on the scene, Workers behind the scene',
          'Database System Concepts & Architecture: Data Models, Schemas, Instances, Three-Schema Architecture (Internal, Conceptual, External)',
          'Data Independence: Logical Data Independence vs Physical Data Independence',
          'DBMS Languages: DDL, DML, DCL, Interfaces',
          'Data Modeling Using ER Model: Entities, Entity Types, Attributes (Simple, Composite, Multi-valued, Derived, Key attributes)',
          'Relationship Types, Degree, Roles, Structural Constraints (Cardinality Ratios 1:1, 1:N, M:N, Participation Constraints: Total vs Partial)',
          'Weak Entity Types (Identifying owner, Identifying relationship, Partial key/Discriminator)',
          'Enhanced ER (EER): Subclasses, Superclasses, Specialization, Generalization, Disjointness & Completeness constraints',
          'ER-to-Relational Mapping: 7-step mapping algorithm for entities, relationships, and multivalued attributes'
        ],
        repetitiveQuestions: [
          {
            question: 'Explain the Three-Schema Architecture with a neat diagram. Differentiate between Logical Data Independence and Physical Data Independence with examples.',
            marks: 10,
            bloomLevel: 'L2',
            frequency: 'Very High',
            rubricPreview: 'Three-schema architecture diagram (External, Conceptual, Internal): 4M | Levels explanation: 3M | Logical vs Physical data independence: 3M',
            examinerTrap: 'Students often fail to state that physical data independence is easier to achieve than logical data independence.'
          },
          {
            question: 'Design an Entity-Relationship (ER) diagram for a Hospital Management System. Clearly specify entity types, key attributes, relationships, structural constraints (1:1, 1:N, M:N), weak entity types, and multi-valued attributes.',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Entities & attributes (Doctor, Patient, Ward, Treatment): 3M | Relationships & cardinality constraints: 4M | Weak entity (e.g. Dependent/Bill) & double rectangle/diamond: 3M',
            examinerTrap: 'Must use double rectangle for weak entity, double diamond for identifying relationship, and double oval for multi-valued attribute.'
          },
          {
            question: 'Explain the step-by-step algorithm to map an ER diagram into a Relational Schema. Show how to map 1:N and M:N relationship types.',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: '1:N mapping (foreign key in N-side): 4M | M:N mapping (cross-reference table with composite primary key): 4M',
            examinerTrap: 'Never place foreign key on the 1-side of a 1:N relationship; it must strictly go on the N-side.'
          }
        ],
        keyDerivations: [
          '7-Step ER to Relational schema mapping transformation rules',
          'Weak entity composite primary key: Owner Primary Key + Partial Key',
          'Specialization constraints: Disjoint (d) vs Overlap (o), Total vs Partial participation'
        ],
        passingPackagePriority: 'Three-Schema Architecture diagram + Hospital/Company ER diagram design with cardinalities.',
        distinctionEdgeCases: 'Mapping Specialization/Generalization hierarchies to relations using 4 options (single table, multiple tables with nulls, sub-relations).'
      },
      {
        moduleNumber: 2,
        title: 'Relational Data Model & Relational Algebra',
        hours: 10,
        syllabusTopics: [
          'Relational Model Concepts: Domains, Attributes, Tuples, Relations, Characteristics of relations',
          'Relational Integrity Constraints: Domain constraints, Key constraints (Superkey, Candidate Key, Primary Key)',
          'Entity Integrity Constraint (Primary key cannot contain NULL)',
          'Referential Integrity Constraint (Foreign Key rules: CASCADE, SET NULL, RESTRICT/REJECT)',
          'Relational Algebra Operations: Unary operators - SELECT (sigma), PROJECT (pi), RENAME (rho)',
          'Set Theoretic Operations: UNION, INTERSECTION, SET DIFFERENCE, CARTESIAN PRODUCT',
          'Binary Relational Operations: JOIN (Theta join, Equijoin, Natural Join), DIVISION operation (for queries with "ALL")',
          'Outer Joins: Left Outer Join, Right Outer Join, Full Outer Join'
        ],
        repetitiveQuestions: [
          {
            question: 'Given the schema: EMPLOYEE(EmpNo, EName, Salary, DeptNo), DEPARTMENT(DeptNo, DName, Location). Write Relational Algebra queries to: (i) Retrieve names of employees working in "Research" department, (ii) Find names of employees earning salary > 50000, (iii) Retrieve employees who work in every department.',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Query (i) using Natural Join & Select: 3M | Query (ii) using Select & Project: 3M | Query (iii) using DIVISION operator: 4M',
            examinerTrap: 'Queries with "all" or "every" MUST use the Division operator (÷). Evaluators look specifically for the division symbol.'
          },
          {
            question: 'Explain the four types of Relational Integrity Constraints with appropriate examples. What happens during insert/delete violations in referential integrity?',
            marks: 8,
            bloomLevel: 'L2',
            frequency: 'Very High',
            rubricPreview: 'Domain & Key constraints: 3M | Entity integrity (no null in PK): 2M | Referential integrity & foreign key violations (CASCADE, SET NULL): 3M',
            examinerTrap: 'Explain foreign key referencing a valid primary key or NULL.'
          }
        ],
        keyDerivations: [
          'Natural Join definition: R ⋈ S = pi_attributes(sigma_R.A=S.A(R x S))',
          'Division operator definition: R ÷ S = pi_X(R) - pi_X((pi_X(R) x S) - R)'
        ],
        passingPackagePriority: 'Relational Integrity Constraints + Relational Algebra queries (Select, Project, Join).',
        distinctionEdgeCases: 'Division operator algebraic derivation and outer joins handling null-padded tuples.'
      },
      {
        moduleNumber: 3,
        title: 'Structured Query Language (SQL)',
        hours: 10,
        syllabusTopics: [
          'SQL Data Definition: CREATE TABLE, ALTER TABLE, DROP TABLE, TRUNCATE TABLE, Table Constraints (PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK)',
          'SQL Data Manipulation: INSERT, UPDATE, DELETE statements',
          'Basic SQL Queries: SELECT-FROM-WHERE block, Pattern matching using LIKE, Ordering using ORDER BY',
          'Complex SQL Queries: Nested subqueries with IN, ALL, ANY, EXISTS, NOT EXISTS',
          'Correlated Subqueries and Subquery Execution',
          'Aggregate Functions: COUNT, SUM, AVG, MIN, MAX',
          'Grouping: GROUP BY and HAVING clauses, Execution precedence of WHERE vs HAVING',
          'Joins in SQL: INNER JOIN, LEFT/RIGHT/FULL OUTER JOIN, NATURAL JOIN',
          'SQL Views: CREATE VIEW, Updatable views vs Read-only views, Dropping views',
          'SQL Triggers: BEFORE/AFTER triggers, Row-level vs Statement-level triggers'
        ],
        repetitiveQuestions: [
          {
            question: 'Consider the schema: SAILORS(sid, sname, rating, age), BOATS(bid, bname, color), RESERVES(sid, bid, day). Write SQL queries for: (i) Find names of sailors who reserved red or green boats, (ii) Find sailors who have reserved all boats, (iii) Find average age of sailors for each rating level having at least 2 sailors.',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Query (i) using JOIN and IN/OR: 3M | Query (ii) using NOT EXISTS double nested subquery: 4M | Query (iii) using GROUP BY rating HAVING COUNT(*) >= 2: 3M',
            examinerTrap: 'WHERE filters rows BEFORE grouping; HAVING filters groups AFTER aggregation. Using WHERE count(*) >= 2 results in syntax error.'
          },
          {
            question: 'Explain SQL Views. What are Updatable Views? Write syntax to create a view and discuss conditions under which a view cannot be updated.',
            marks: 8,
            bloomLevel: 'L2',
            frequency: 'High',
            rubricPreview: 'View definition & motivation: 2M | CREATE VIEW syntax & example: 3M | Updatability rules (no aggregate, no distinct, no group by): 3M',
            examinerTrap: 'Views containing GROUP BY or aggregate functions cannot be updated directly.'
          },
          {
            question: 'What is a Database Trigger? Explain the components of a trigger (Event, Condition, Action). Write an SQL trigger to prevent inserting salary < 10000 in EMPLOYEE table.',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'High',
            rubricPreview: 'Trigger concept & ECA rules: 3M | Complete SQL trigger syntax: 4M | Explanation: 1M',
            examinerTrap: 'Use BEFORE INSERT ON Employee FOR EACH ROW with SIGNAL SQLSTATE error handling.'
          }
        ],
        keyDerivations: [
          'Logical query processing order: FROM -> ON -> JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY',
          'Universal quantification mapping to SQL: For all x P(x) = NOT EXISTS (NOT P(x))'
        ],
        passingPackagePriority: 'SQL queries with GROUP BY and HAVING + Nested subqueries with IN/EXISTS.',
        distinctionEdgeCases: 'Correlated subqueries optimization and Recursive CTE (WITH RECURSIVE) queries.'
      },
      {
        moduleNumber: 4,
        title: 'Normalization & Relational Database Design',
        hours: 10,
        syllabusTopics: [
          'Informal Design Guidelines: Semantics of attributes, Redundant information, Insertion/Deletion/Update anomalies, NULL values, Spurious tuples generation',
          'Functional Dependencies (FDs): Definition X -> Y, Armstrong\'s Axioms (Reflexivity, Augmentation, Transitivity), Secondary inference rules (Union, Decomposition, Pseudo-transitivity)',
          'Attribute Closure (X+) Algorithm: Finding candidate keys of a relation',
          'Normal Forms Based on Primary Keys: First Normal Form (1NF: multi-valued and composite attributes elimination), Second Normal Form (2NF: full functional dependency, removal of partial dependency), Third Normal Form (3NF: transitive dependency removal)',
          'Boyce-Codd Normal Form (BCNF): Definition (for every non-trivial X -> Y, X must be superkey), Comparison of 3NF vs BCNF',
          'Properties of Relational Decompositions: Lossless (Non-additive) Join property test, Dependency Preservation property test'
        ],
        repetitiveQuestions: [
          {
            question: 'Define Functional Dependency. State and prove Armstrong\'s Axioms: Reflexivity, Augmentation, and Transitivity.',
            marks: 8,
            bloomLevel: 'L2',
            frequency: 'Very High',
            rubricPreview: 'FD definition X -> Y: 2M | Proof of Reflexivity: 2M | Proof of Augmentation: 2M | Proof of Transitivity: 2M',
            examinerTrap: 'Must provide mathematical tuple definitions (if t1[X] = t2[X] then t1[Y] = t2[Y]) in proofs.'
          },
          {
            question: 'Given relation R(A, B, C, D, E, F) and functional dependencies F = {AB -> C, C -> D, D -> E, E -> F, F -> B}. (i) Find all candidate keys of R using attribute closure, (ii) Determine the highest normal form of R, (iii) Decompose R into 3NF/BCNF.',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Candidate key derivation (AB+, AC+, etc.): 4M | Highest normal form identification: 3M | Lossless decomposition into BCNF/3NF: 3M',
            examinerTrap: 'Always check if single attributes like A appear only on LHS; A must be part of every candidate key.'
          },
          {
            question: 'Define 1NF, 2NF, 3NF, and BCNF. Provide an example schema violating each normal form and show how normalization resolves anomalies.',
            marks: 10,
            bloomLevel: 'L2',
            frequency: 'Very High',
            rubricPreview: '1NF definition & fix: 2.5M | 2NF partial dependency definition & fix: 2.5M | 3NF transitive dependency definition & fix: 2.5M | BCNF definition & comparison: 2.5M',
            examinerTrap: 'Clearly state: 2NF removes partial dependency, 3NF removes transitive dependency.'
          }
        ],
        keyDerivations: [
          'Lossless Join Decomposition Condition for R into R1, R2: (R1 ∩ R2 -> R1) OR (R1 ∩ R2 -> R2)',
          'Attribute Closure Algorithm X+ iteration to fixpoint',
          '3NF relaxation: X -> A is in 3NF if X is Superkey OR A is Prime Attribute (part of some candidate key)'
        ],
        passingPackagePriority: 'Definitions of 1NF, 2NF, 3NF, BCNF with examples + Finding candidate keys using Attribute Closure.',
        distinctionEdgeCases: 'Testing dependency preservation during BCNF decomposition and 3NF synthesis algorithm (Bernstein\'s algorithm).'
      },
      {
        moduleNumber: 5,
        title: 'Transaction Management & Concurrency Control',
        hours: 10,
        syllabusTopics: [
          'Transaction Concepts: Transaction states (Active, Partially Committed, Failed, Aborted, Committed)',
          'ACID Properties: Atomicity, Consistency, Isolation, Durability with banking scenarios',
          'Schedules: Serial schedules, Non-serial schedules, Serializable schedules',
          'Conflict Serializability: Conflict equivalent operations, Precedence Graph (Serialization Graph) cycle test algorithm',
          'View Serializability: Definition and relationship to conflict serializability',
          'Concurrency Control Techniques: Two-Phase Locking (2PL: Growing phase, Shrinking phase), Strict 2PL and Rigorous 2PL, Lock conversion',
          'Deadlock Handling: Deadlock prevention (Wait-Die and Wound-Wait schemes based on timestamps), Deadlock detection using Wait-For Graph (WFG), Deadlock recovery',
          'Database Recovery: Write-Ahead Logging (WAL), Checkpoints, Shadow paging'
        ],
        repetitiveQuestions: [
          {
            question: 'Explain ACID properties of a transaction. Illustrate how DBMS preserves Atomicity and Isolation during money transfer between two bank accounts.',
            marks: 8,
            bloomLevel: 'L2',
            frequency: 'Very High',
            rubricPreview: 'Atomicity explanation (Recovery manager): 2M | Consistency explanation: 2M | Isolation explanation (Concurrency control): 2M | Durability explanation: 2M',
            examinerTrap: 'Always provide step-by-step SQL or pseudo-operations (Debit A, Credit B) and show failure scenario.'
          },
          {
            question: 'What is a Conflict Serializable schedule? Test whether the following schedule is conflict serializable using a Precedence Graph: S: r1(X); r2(Z); r1(Z); r3(X); r3(Y); w1(X); c1; w2(Z); w3(Y); c2; c3.',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Conflicting operations definition: 2M | Step-by-step edges in precedence graph: 5M | Cycle detection & conclusion (Acyclic => Conflict Serializable): 3M',
            examinerTrap: 'Two operations conflict if and only if they belong to different transactions, access the same data item, and AT LEAST ONE is a write operation.'
          },
          {
            question: 'Explain the Two-Phase Locking (2PL) protocol. Differentiate between Basic 2PL, Strict 2PL, and Rigorous 2PL. How does 2PL ensure serializability?',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Growing phase and shrinking phase: 3M | Proof of conflict serializability: 2M | Strict 2PL (hold write locks until commit) & Rigorous 2PL (hold all locks): 3M',
            examinerTrap: 'State clearly that basic 2PL does NOT prevent deadlocks!'
          }
        ],
        keyDerivations: [
          'Precedence Graph construction algorithm: Edge Ti -> Tj if conflicting operation in Ti occurs before Tj',
          'Wait-Die scheme (non-preemptive): If older requests younger -> wait; if younger requests older -> dies',
          'Wound-Wait scheme (preemptive): If older requests younger -> wounds (preempts); if younger requests older -> wait'
        ],
        passingPackagePriority: 'ACID properties + Precedence Graph conflict serializability test + Two-Phase Locking (2PL).',
        distinctionEdgeCases: 'View serializability testing with blind writes and ARIES database recovery protocol (Analysis, Redo, Undo).'
      }
    ],
    pyqs: [],
    drills: [
      {
        id: 'db1',
        subjectId: 'bcs503',
        moduleNum: 1,
        question: 'Which level of data independence ensures that changes to the conceptual schema do not affect external schemas and application programs?',
        options: ['Physical Data Independence', 'Logical Data Independence', 'Internal Data Independence', 'Storage Independence'],
        correctIndex: 1,
        explanation: 'Logical data independence refers to the ability to modify the conceptual schema without requiring changes to external views or application programs.',
        vtuReference: 'BCS503 Module 1 - Three-Schema Architecture',
        bloomLevel: 'L1'
      },
      {
        id: 'db2',
        subjectId: 'bcs503',
        moduleNum: 2,
        question: 'Which relational algebra operator is used to retrieve tuples that are associated with all tuples of another relation?',
        options: ['Natural Join (⋈)', 'Cartesian Product (x)', 'Division (÷)', 'Theta Join'],
        correctIndex: 2,
        explanation: 'The division operator (÷) is specifically suited for queries that include the phrase "for all" or "for every".',
        vtuReference: 'BCS503 Module 2 - Relational Algebra Division',
        bloomLevel: 'L2'
      },
      {
        id: 'db3',
        subjectId: 'bcs503',
        moduleNum: 3,
        question: 'What is the correct logical execution order of clauses in an SQL query?',
        options: ['SELECT -> FROM -> WHERE -> GROUP BY', 'FROM -> WHERE -> GROUP BY -> HAVING -> SELECT', 'FROM -> SELECT -> WHERE -> HAVING', 'WHERE -> FROM -> GROUP BY -> SELECT'],
        correctIndex: 1,
        explanation: 'SQL logical processing order starts with FROM (retrieving relations), filters with WHERE, groups with GROUP BY, filters groups with HAVING, and evaluates SELECT expressions.',
        vtuReference: 'BCS503 Module 3 - SQL Clause Processing Order',
        bloomLevel: 'L2'
      },
      {
        id: 'db4',
        subjectId: 'bcs503',
        moduleNum: 4,
        question: 'A relation is in 2NF if and only if it is in 1NF and what condition is satisfied?',
        options: ['No transitive dependencies exist', 'Every non-prime attribute is fully functionally dependent on every candidate key (no partial dependencies)', 'Every determinant is a superkey', 'All attributes are atomic'],
        correctIndex: 1,
        explanation: '2NF requires elimination of partial dependencies: no non-prime attribute can depend on a proper subset of any candidate key.',
        vtuReference: 'BCS503 Module 4 - Normalization 2NF',
        bloomLevel: 'L1'
      },
      {
        id: 'db5',
        subjectId: 'bcs503',
        moduleNum: 5,
        question: 'In timestamp-based deadlock prevention, what happens under the "Wound-Wait" scheme if an older transaction T_old requests a resource held by a younger transaction T_young?',
        options: ['T_old dies', 'T_old waits', 'T_old preempts (wounds) T_young and rolls it back', 'Both transactions are aborted'],
        correctIndex: 2,
        explanation: 'Wound-Wait is preemptive: if an older transaction requests a lock held by a younger transaction, the older transaction "wounds" (preempts) the younger one, forcing it to abort and release the lock.',
        vtuReference: 'BCS503 Module 5 - Deadlock Prevention Schemes',
        bloomLevel: 'L2'
      }
    ]
  },
  {
    id: 'bcs504',
    code: 'BCS504',
    name: 'Theory of Computation (Automata & Computability)',
    scheme: '2022 Scheme',
    semester: 5,
    credits: 3,
    cieMarks: 50,
    seeMarks: 100,
    description: 'Core 5th semester theoretical computer science course: Deterministic & Non-deterministic Finite Automata (DFA/NFA), Regular Expressions & Pumping Lemma, Context-Free Grammars & Pushdown Automata (PDA), Turing Machines, and Decidability.',
    textbooks: [
      'John E. Hopcroft, Rajeev Motwani, Jeffrey D. Ullman, "Introduction to Automata Theory, Languages, and Computation", 3rd Edition, Pearson Education.',
      'Peter Linz, "An Introduction to Formal Languages and Automata", 6th Edition, Jones & Bartlett Learning.',
      'Michael Sipser, "Introduction to the Theory of Computation", 3rd Edition, Cengage Learning.'
    ],
    passingThreshold: 35,
    modules: [
      {
        moduleNumber: 1,
        title: 'Finite Automata (DFA, NFA & Epsilon-NFA)',
        hours: 10,
        syllabusTopics: [
          'Introduction: Alphabets, Strings, Languages, Power of alphabet, String operations',
          'Deterministic Finite Automata (DFA): Formal definition 5-tuple (Q, Sigma, delta, q0, F), Transition diagrams, Transition tables, Language accepted by DFA',
          'Design of DFAs: Strings ending with specific pattern, Strings containing substring, Divisibility by integer k, Modulo counters',
          'Non-Deterministic Finite Automata (NFA): Definition, Transition function delta: Q x Sigma -> 2^Q, Acceptance in NFA',
          'Equivalence of DFA and NFA: Subset Construction (Subset evaluation algorithm to convert NFA to DFA)',
          'NFA with Epsilon Transitions (Epsilon-NFA): Epsilon-closure computation, Algorithm to convert Epsilon-NFA to DFA without epsilon transitions'
        ],
        repetitiveQuestions: [
          {
            question: 'Define DFA and NFA formally with their 5-tuples. Convert the following NFA into an equivalent DFA using Subset Construction algorithm: Q = {q0, q1, q2}, Sigma = {0, 1}, delta(q0, 0) = {q0, q1}, delta(q0, 1) = {q0}, delta(q1, 1) = {q2}, start state q0, final state {q2}.',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: '5-tuple definitions: 2M | Subset construction transition table: 5M | Resulting DFA state diagram & final states: 3M',
            examinerTrap: 'Any state subset containing original final state q2 must be marked as a final state in the resulting DFA.'
          },
          {
            question: 'Design a DFA over alphabet Sigma = {a, b} to accept: (i) Strings containing "aba" as a substring, (ii) Strings where the number of a\'s is divisible by 3.',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'DFA (i) state transition diagram (4 states): 4M | DFA (ii) modulo 3 state diagram (3 states): 4M',
            examinerTrap: 'Do not forget self-loops and dead states where applicable. Missing transitions for any input symbol in DFA loses marks!'
          },
          {
            question: 'Define Epsilon-Closure. Compute Epsilon-closure for all states of a given Epsilon-NFA and convert it into an equivalent DFA.',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'High',
            rubricPreview: 'Epsilon-closure definition & algorithm: 2M | Epsilon-closure computation for each state: 3M | Resulting transition table: 3M',
            examinerTrap: 'Epsilon-closure of state q ALWAYS contains state q itself!'
          }
        ],
        keyDerivations: [
          'Subset Construction Theorem: If L is accepted by an NFA, then L is accepted by a DFA with at most 2^|Q| states',
          'Epsilon-Closure definition: eps-closure(q) is the set of all states reachable from q by epsilon transitions only'
        ],
        passingPackagePriority: 'DFA design for binary strings / substrings + NFA to DFA subset construction table.',
        distinctionEdgeCases: 'Proving lower bound of 2^n states when converting NFA for language "n-th symbol from right is 1" to DFA.'
      },
      {
        moduleNumber: 2,
        title: 'Regular Expressions, Pumping Lemma & DFA Minimization',
        hours: 10,
        syllabusTopics: [
          'Regular Expressions (RE): Definition, Primitive expressions, Operators (+, concatenation, Kleene star *), Algebraic laws for REs',
          'Equivalence of Regular Expressions and Finite Automata: Thompson\'s Construction (RE to Epsilon-NFA), State Elimination Method (DFA to RE)',
          'Pumping Lemma for Regular Languages: Formal statement and theorem proof',
          'Applications of Pumping Lemma: Proving non-regularity of languages such as L = {0^n 1^n | n >= 0}, L = {w w^R}, L = {0^(n^2)}',
          'Closure Properties of Regular Languages: Union, Intersection, Complement, Difference, Reversal, Kleene Closure, Homomorphism',
          'DFA Minimization: Indistinguishable vs Distinguishable states, Table-Filling Algorithm (Myhill-Nerode theorem equivalence classes)'
        ],
        repetitiveQuestions: [
          {
            question: 'State the Pumping Lemma for Regular Languages. Using Pumping Lemma, prove that the language L = {a^n b^n | n >= 0} is NOT regular.',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Pumping lemma statement (n >= p, w = xyz, |xy| <= p, |y| >= 1, x y^i z in L): 3M | Choose string w = a^p b^p: 1M | Decompose into y containing only a\'s: 2M | Pump i=0 or i=2 showing contradiction: 2M',
            examinerTrap: 'Students often assume y is a specific string instead of considering all possible decompositions where |xy| <= p.'
          },
          {
            question: 'Minimize the following DFA using the Table-Filling (Equivalence Partition) Algorithm. Show the marked step table and draw the minimized DFA state diagram.',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Initial marking (Final vs Non-final states): 2M | Successive marking passes using transitions: 5M | Grouping equivalent states: 1.5M | Minimized DFA diagram: 1.5M',
            examinerTrap: 'Make sure unreachable states are removed BEFORE running the table-filling algorithm.'
          },
          {
            question: 'Convert the following DFA into an equivalent Regular Expression using the State Elimination Method.',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Add new start state q_in and single final state q_out: 2M | Step-by-step intermediate state elimination with updated regex labels: 4M | Final regular expression: 2M',
            examinerTrap: 'Formula when eliminating state q: R_ij_new = R_ij + R_iq (R_qq)* R_qj. Forgetting the loop (R_qq)* loses 2 marks.'
          }
        ],
        keyDerivations: [
          'Pumping Lemma statement: For any regular language L, there exists p such that for all |w| >= p, w = xyz with |xy| <= p, |y| >= 1, and for all i >= 0, x y^i z in L',
          'State Elimination update formula: R\'(p, q) = R(p, q) + R(p, r) R(r, r)* R(r, q)'
        ],
        passingPackagePriority: 'Pumping Lemma proof for L = {0^n 1^n} + Minimization of DFA using Table-Filling method.',
        distinctionEdgeCases: 'Myhill-Nerode Theorem equivalence relations and distinguishing suffix bounds.'
      },
      {
        moduleNumber: 3,
        title: 'Context-Free Grammars (CFG) & Pushdown Automata (PDA)',
        hours: 10,
        syllabusTopics: [
          'Context-Free Grammars (CFG): 4-tuple (V, T, P, S), Sentential forms, Leftmost Derivations (LMD), Rightmost Derivations (RMD)',
          'Derivation Trees (Parse Trees): Yield of a tree, Subtrees',
          'Ambiguity in Grammars: Ambiguous grammars, Inherent ambiguity, Proving ambiguity with distinct parse trees for string',
          'Simplification of CFGs: Elimination of Useless Symbols, Elimination of Epsilon-productions (Null productions), Elimination of Unit productions (A -> B)',
          'Normal Forms: Chomsky Normal Form (CNF: A -> BC or A -> a) algorithm, Greibach Normal Form (GNF)',
          'Pushdown Automata (PDA): Definition 7-tuple (Q, Sigma, Gamma, delta, q0, Z0, F), Instantaneous Descriptions (ID)',
          'Acceptance by Final State vs Acceptance by Empty Stack, Equivalence of PDA and CFG'
        ],
        repetitiveQuestions: [
          {
            question: 'Prove that the grammar E -> E + E | E * E | (E) | id is ambiguous by drawing two distinct parse trees and two distinct leftmost derivations for the string id + id * id.',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Definition of Ambiguity: 2M | Leftmost derivation 1 & Parse tree 1 (evaluates + first): 3M | Leftmost derivation 2 & Parse tree 2 (evaluates * first): 3M',
            examinerTrap: 'Must show TWO parse trees having different structures for the EXACT SAME string.'
          },
          {
            question: 'Design a Pushdown Automata (PDA) to accept the language L = {w c w^R | w in {a, b}*}. Show the formal 7-tuple definition, state diagram, and trace Instantaneous Descriptions for the string "abcba".',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'PDA 7-tuple definition & stack alphabet: 2M | State transition functions (push in q0, skip c to q1, pop in q1, accept in q2): 5M | Complete ID trace for "abcba": 3M',
            examinerTrap: 'Z0 stack start symbol must be explicitly defined and popped or retained at final state.'
          },
          {
            question: 'Convert the following CFG into Chomsky Normal Form (CNF): S -> a B | b A, A -> a | a S | b A A, B -> b | b S | a B B.',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Eliminate epsilon & unit productions (already absent): 1M | Replace terminals in composite rules: 3M | Break right-hand sides of length > 2 into pairs: 4M',
            examinerTrap: 'All rules in CNF must strictly take the form A -> BC or A -> a. No mixed forms allowed!'
          }
        ],
        keyDerivations: [
          'CNF Transformation sequence: Epsilon elimination -> Unit elimination -> Terminal substitution -> Binary rule cascade',
          'CFG to PDA translation: delta(q, eps, A) = {(q, alpha)} for all A -> alpha, delta(q, a, a) = {(q, eps)}'
        ],
        passingPackagePriority: 'Ambiguity proof of arithmetic CFG with 2 parse trees + Design of PDA for palindrome L = {w c w^R}.',
        distinctionEdgeCases: 'Equivalence proof that L(M) acceptance by final state equals N(M) acceptance by empty stack for PDAs.'
      },
      {
        moduleNumber: 4,
        title: 'Properties of CFLs & Turing Machines (TM)',
        hours: 10,
        syllabusTopics: [
          'Pumping Lemma for Context-Free Languages: Statement (w = u v x y z, |vxy| <= p, |vy| >= 1, u v^i x y^i z in L), Applications proving non-CFLs like L = {a^n b^n c^n}',
          'Closure Properties of Context-Free Languages: Union, Concatenation, Kleene Star (NOT closed under Intersection and Complement)',
          'Turing Machine (TM) Model: Historical perspective, 7-tuple definition (Q, Sigma, Gamma, delta, q0, B, F), Tape head, Moves (L, R)',
          'Instantaneous Descriptions (ID) of Turing Machines',
          'Design of Turing Machines: L = {0^n 1^n | n >= 1}, L = {a^n b^n c^n | n >= 1}, L = {w w | w in {0, 1}*}, Unary addition and multiplication',
          'Modifications of Turing Machines: Multi-tape TM, Non-deterministic TM, Equivalence to standard TM'
        ],
        repetitiveQuestions: [
          {
            question: 'Design a Turing Machine to accept the language L = {0^n 1^n | n >= 1}. Provide the formal 7-tuple definition, state transition table, transition graph, and trace the Instantaneous Descriptions (IDs) for input string "0011".',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: '7-tuple formal definition: 2M | Transition table & logic (match 0 with X, move right, match 1 with Y, move left): 4M | State transition diagram: 2M | ID trace for "0011": 2M',
            examinerTrap: 'State transitions must include tape write symbol and head direction (L or R). Missing direction loses marks.'
          },
          {
            question: 'Design a Turing Machine to perform Unary Addition: f(m, n) = m + n. Trace for 3 + 2 (input 000100).',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'High',
            rubricPreview: 'Logic to erase separator 1 and adjust end 0: 3M | Transition table: 3M | Trace for input string: 2M',
            examinerTrap: 'Specify unary representation: n is represented as 0^n or 1^(n+1).'
          },
          {
            question: 'State Pumping Lemma for Context-Free Languages. Prove that L = {a^n b^n c^n | n >= 1} is not a context-free language.',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Pumping lemma statement for CFL: 3M | Selection of string w = a^p b^p c^p: 1M | Analysis of cases for substring vxy: 2M | Contradiction upon pumping i=0 or i=2: 2M',
            examinerTrap: 'Substrings v and y cannot contain occurrences of all three symbols a, b, and c because |vxy| <= p.'
          }
        ],
        keyDerivations: [
          'Turing Machine Instantaneous Description notation: alpha_1 q alpha_2',
          'Theorem: Multi-tape Turing Machines have identical computational power to single-tape TMs'
        ],
        passingPackagePriority: 'Design of Turing Machine for L = {0^n 1^n} with complete transition table and ID trace.',
        distinctionEdgeCases: 'Turing machine simulating 2-stack pushdown automaton and Church-Turing thesis implications.'
      },
      {
        moduleNumber: 5,
        title: 'Undecidability & Chomsky Hierarchy',
        hours: 10,
        syllabusTopics: [
          'Decidability: Decidable languages, Recursively Enumerable (RE) languages, Recursive (R) languages, Relationship between R and RE',
          'Universal Turing Machine (UTM): Encoding of Turing Machines',
          'Halting Problem of Turing Machine: Proof of undecidability by Diagonalization / Contradiction',
          'Post Correspondence Problem (PCP): Definition, Modified PCP (MPCP), Undecidability proof outline',
          'Chomsky Hierarchy: Type 0 (Unrestricted / Recursively Enumerable), Type 1 (Context-Sensitive), Type 2 (Context-Free), Type 3 (Regular), Automata recognizers for each type'
        ],
        repetitiveQuestions: [
          {
            question: 'Explain the Halting Problem of Turing Machine. Mathematically prove that the Halting Problem is undecidable using diagonalization/contradiction.',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Problem definition: 2M | Construction of hypothetical decider machine H: 2M | Construction of antagonistic machine D(M): 2M | Proof of contradiction when D is fed D: 2M',
            examinerTrap: 'Clearly write the contradiction: D halts on D if and only if D does not halt on D.'
          },
          {
            question: 'What is Post Correspondence Problem (PCP)? Explain with an example. Show whether the following lists of strings have a match: List A = (b, bab^3, ba), List B = (b^3, ba, a).',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'PCP definition & matching sequence requirement: 3M | Step-by-step match search with indices: 3M | Final index sequence: 2M',
            examinerTrap: 'PCP is undecidable in general, but specific finite instances can be solved by string matching.'
          },
          {
            question: 'Describe Chomsky Hierarchy of Languages with a neat diagram. Tabulate each type with its grammar form, language class, and recognizing automata.',
            marks: 8,
            bloomLevel: 'L2',
            frequency: 'Very High',
            rubricPreview: 'Venn diagram of hierarchy: 2M | Type 0 to Type 3 grammar rules: 3M | Recognizing machines (TM, LBA, PDA, FA): 3M',
            examinerTrap: 'Type 1 is Context-Sensitive recognized by Linear Bounded Automata (LBA).'
          }
        ],
        keyDerivations: [
          'Proof that L_d (Diagonalization language) is not recursively enumerable',
          'Reduction technique: If P_1 is undecidable and P_1 <= P_2, then P_2 is undecidable'
        ],
        passingPackagePriority: 'Halting Problem undecidability proof + Chomsky Hierarchy table & diagram.',
        distinctionEdgeCases: 'Rice\'s Theorem proof that any non-trivial semantic property of RE languages is undecidable.'
      }
    ],
    pyqs: [],
    drills: [
      {
        id: 'tc1',
        subjectId: 'bcs504',
        moduleNum: 1,
        question: 'If an NFA has n states, what is the maximum number of states in its equivalent minimal/power-set DFA?',
        options: ['n^2', '2^n', 'n!', '2n'],
        correctIndex: 1,
        explanation: 'By the Subset Construction algorithm, every subset of the NFA states can form a state in the DFA, giving at most 2^n states.',
        vtuReference: 'BCS504 Module 1 - Subset Construction',
        bloomLevel: 'L1'
      },
      {
        id: 'tc2',
        subjectId: 'bcs504',
        moduleNum: 2,
        question: 'Which of the following languages can be proven NON-REGULAR using the Pumping Lemma?',
        options: ['L = {w in {a, b}* | w contains "ab"}', 'L = {a^n b^m | n, m >= 1}', 'L = {0^n 1^n | n >= 0}', 'L = {w | |w| is even}'],
        correctIndex: 2,
        explanation: 'L = {0^n 1^n | n >= 0} requires unbounded counting memory which finite automata cannot provide, and pumping lemma produces strings outside L.',
        vtuReference: 'BCS504 Module 2 - Pumping Lemma for Regular Languages',
        bloomLevel: 'L2'
      },
      {
        id: 'tc3',
        subjectId: 'bcs504',
        moduleNum: 3,
        question: 'In Chomsky Normal Form (CNF), all grammar production rules must strictly have which form?',
        options: ['A -> BC or A -> a', 'A -> a B or A -> a', 'A -> a b c', 'A -> alpha where |alpha| <= 2'],
        correctIndex: 0,
        explanation: 'In CNF, every production rule must be either of the form A -> BC (two non-terminals) or A -> a (a single terminal).',
        vtuReference: 'BCS504 Module 3 - Normal Forms CNF',
        bloomLevel: 'L1'
      },
      {
        id: 'tc4',
        subjectId: 'bcs504',
        moduleNum: 4,
        question: 'Which recognizing machine class corresponds to Context-Sensitive Languages (Type 1) in the Chomsky Hierarchy?',
        options: ['Finite Automata', 'Pushdown Automata', 'Linear Bounded Automata (LBA)', 'Turing Machine (Unrestricted)'],
        correctIndex: 2,
        explanation: 'Context-Sensitive Languages (Type 1) are generated by context-sensitive grammars and recognized by Linear Bounded Automata (LBA).',
        vtuReference: 'BCS504 Module 4 & 5 - Chomsky Hierarchy',
        bloomLevel: 'L1'
      },
      {
        id: 'tc5',
        subjectId: 'bcs504',
        moduleNum: 5,
        question: 'Alan Turing proved that the Halting Problem is:',
        options: ['Decidable in polynomial time', 'Decidable in exponential time', 'Undecidable (no general algorithm can solve it)', 'Context-Free'],
        correctIndex: 2,
        explanation: 'Turing proved by contradiction/diagonalization that there exists no general algorithm capable of deciding whether an arbitrary Turing machine halts on an arbitrary input.',
        vtuReference: 'BCS504 Module 5 - Halting Problem Undecidability',
        bloomLevel: 'L2'
      }
    ]
  },
  {
    id: 'bcs501',
    code: 'BCS501',
    name: 'Software Engineering & Project Management',
    scheme: '2022 Scheme',
    semester: 5,
    credits: 3,
    cieMarks: 50,
    seeMarks: 100,
    description: '5th semester core course grounded in Pressman (Ch 1–7, 26) and Hughes, Cotterell & Mall (Ch 1, 2, 13): Process Models, Requirements Modeling, Agile & Practice Principles, Software Project Management & Evaluation (NPV, IRR, Decision Trees), and Software Quality (ISO 9126) & Project Estimation (COCOMO II, Putnam).',
    textbooks: [
      'Roger S. Pressman, "Software Engineering: A Practitioner\'s Approach", 7th Edition, McGraw-Hill (Modules 1, 2, 3 & Module 5 Ch 26).',
      'Bob Hughes, Mike Cotterell, Rajib Mall, "Software Project Management", McGraw-Hill (Module 4 Ch 1–2 & Module 5 Ch 13).'
    ],
    passingThreshold: 35,
    modules: [
      {
        moduleNumber: 1,
        title: 'Software Engineering & Process Models (Pressman Ch 1 & 2)',
        hours: 10,
        syllabusTopics: [
          'Ch 1: Nature of Software (Dual Role, Bathtub vs Deterioration curves, 7 Application Domains, Legacy Software), WebApps attributes',
          'Ch 1: Software Engineering Layered Technology (Quality Focus, Process, Methods, Tools), IEEE definition, 5 Framework Activities & 8 Umbrella Activities',
          'Ch 1: Essence of Practice (Polya\'s 4 steps, David Hooker\'s 7 Principles), Software Myths (Management, Customer, Practitioner), SafeHome case study',
          'Ch 2: Generic Process Model, 4 Process Flows (Linear, Iterative, Evolutionary, Parallel), Task Sets, Process Patterns (Ambler template), Process Assessment (SCAMPI, CBA IPI, SPICE ISO/IEC 15504, ISO 9001:2000)',
          'Ch 2: Prescriptive & Evolutionary Process Models (Waterfall, V-Model, Incremental, Prototyping, Boehm\'s Spiral Model, Concurrent Models), Specialized Models (COTS, Formal Methods/Cleanroom, AOSD), Unified Process (UP 5 Phases), PSP & TSP'
        ],
        repetitiveQuestions: [
          {
            question: 'Explain Software Engineering as a Layered Technology with a neat diagram. Describe the 5 generic process framework activities and any 6 umbrella activities.',
            marks: 10,
            bloomLevel: 'L2',
            frequency: 'Very High',
            rubricPreview: 'Layered diagram (Quality focus, Process, Methods, Tools): 3M | 5 Framework activities: 4M | 6 Umbrella activities: 3M',
            examinerTrap: 'Quality Focus is the bedrock foundation beneath Process, Methods, and Tools in Pressman Fig 1.3.'
          },
          {
            question: 'Compare Waterfall, Incremental, Prototyping, and Boehm\'s Spiral Process Models with neat diagrams and application scenarios.',
            marks: 10,
            bloomLevel: 'L2',
            frequency: 'Very High',
            rubricPreview: 'Spiral model diagram with risk analysis: 3M | Waterfall & V-model: 2.5M | Incremental & Prototyping: 2.5M | Selection criteria & drawbacks: 2M',
            examinerTrap: 'Mention explicit Risk Analysis in every clockwise revolution of Boehm\'s Spiral Model and prototype throwaway trap.'
          },
          {
            question: 'Discuss David Hooker\'s 7 Principles of Software Engineering Practice and explain the Unified Process (UP) phases with work products.',
            marks: 8,
            bloomLevel: 'L2',
            frequency: 'High',
            rubricPreview: 'Hooker\'s 7 principles: 4M | UP 5 phases (Inception, Elaboration, Construction, Transition, Production): 4M',
            examinerTrap: 'Distinguish UP phases from PSP/TSP framework activities (Watts Humphrey).'
          }
        ],
        keyDerivations: [
          'Hardware Bathtub Failure Curve (Fig 1.1) vs Software Deterioration Curve (Fig 1.2)',
          'Boehm\'s Spiral Model framework activities and Anchor Point milestones (Fig 2.7)'
        ],
        passingPackagePriority: 'SE Layered Technology + Hooker\'s 7 Principles + Waterfall vs Spiral vs Incremental models.',
        distinctionEdgeCases: 'Scott Ambler Process Pattern template (RequirementsUnclear), SCAMPI/SPICE assessment, and PSP vs TSP 5 activities.'
      },
      {
        moduleNumber: 2,
        title: 'Understanding & Modeling Requirements (Pressman Ch 5, 6 & 7)',
        hours: 10,
        syllabusTopics: [
          'Ch 5: 7 Requirements Engineering Tasks (Inception, Elicitation + Christel & Kang problems, Elaboration, Negotiation, Specification + Wiegers SRS Template, Validation, Management)',
          'Ch 5: Groundwork (Stakeholders, Gause & Weinberg questions), Collaborative Gathering (FAST), Quality Function Deployment (QFD: Normal, Expected, Exciting requirements)',
          'Ch 5: Developing Use Cases (Cockburn template, SafeHome InitiateMonitoring & ACS-DCV), Building Requirements Model, Boehm Win-Win Negotiation, Validation Checklist',
          'Ch 6: Requirements Analysis (Arlow & Neustadt Rules of Thumb, Domain Analysis, Structured vs OO), Scenario-Based Modeling, UML Activity & Swimlane Diagrams',
          'Ch 6: Data Modeling (Objects, Attributes, Relationships, ERD Cardinality/Modality) & Class-Based Modeling (Grammatical Parse, Coad & Yourdon 6 criteria, CRC Cards, Entity/Boundary/Controller, Wirfs-Brock, Analysis Packages)',
          'Ch 7: Flow-Oriented Modeling (Level 0/1/2 DFDs, Information Flow Continuity, CSPEC, PAT, PSPEC) & Behavioral Modeling (Events, Passive vs Active states, UML State & Sequence Diagrams)'
        ],
        repetitiveQuestions: [
          {
            question: 'Explain the 7 Requirements Engineering tasks. Discuss Quality Function Deployment (QFD) categories (Normal, Expected, Exciting) and Christel & Kang\'s elicitation problems.',
            marks: 10,
            bloomLevel: 'L2',
            frequency: 'Very High',
            rubricPreview: '7 RE tasks (Inception to Management): 4M | QFD 3 requirement types with SafeHome examples: 3M | Christel & Kang (Scope, Understanding, Volatility): 3M',
            examinerTrap: 'Expected requirements are NOT explicitly stated by the customer, yet their absence causes severe dissatisfaction.'
          },
          {
            question: 'Explain Class-Based Modeling using Grammatical Parse, Coad & Yourdon\'s 6 selection characteristics, and CRC (Class-Responsibility-Collaborator) cards with Entity/Boundary/Controller classes.',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Grammatical parse & Coad-Yourdon 6 criteria: 4M | CRC card diagram & class categories: 4M | Collaborations (is-part-of, has-knowledge-of, depends-upon): 2M',
            examinerTrap: 'Include all 6 Coad & Yourdon criteria (Retained info, Needed services, Multiple attributes, Common attributes, Common operations, Essential requirements).'
          },
          {
            question: 'Draw Level 0, Level 1, and Level 2 Data Flow Diagrams (DFDs) for SafeHome security function. Explain CSPEC, Process Activation Table (PAT), and UML Sequence/State diagrams.',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'High',
            rubricPreview: 'Level 0 Context & Level 1 DFD with flow continuity: 4M | CSPEC, State Diagram & PAT: 3M | UML State/Sequence diagram notation: 3M',
            examinerTrap: 'Information flow continuity between Level 0 and Level 1 DFDs must preserve identical net inputs and outputs.'
          }
        ],
        keyDerivations: [
          'Karl Wiegers SRS Template structure & Cockburn Use-Case template',
          'UML Swimlane Diagram, CRC Cards (Fig 6.8), and DFD/CSPEC/PAT flow continuity (Figs 7.1–7.5)'
        ],
        passingPackagePriority: '7 RE Tasks + QFD Normal/Expected/Exciting + CRC Cards & Coad-Yourdon 6 selection criteria.',
        distinctionEdgeCases: 'CSPEC Process Activation Table (PAT), Wirfs-Brock 5 responsibility guidelines, and Active vs Passive object states.'
      },
      {
        moduleNumber: 3,
        title: 'Agile Development & Principles That Guide Practice (Pressman Ch 3 & 4)',
        hours: 10,
        syllabusTopics: [
          'Ch 3: Agility, Cost of Change Curve (Fig 3.1), Agile Process assumptions, 12 Agility Principles, Human Factors (7 key team traits)',
          'Ch 3: Extreme Programming (XP 5 Values, 4 Framework Activities: Planning/User Stories/Velocity, Design/KIS/CRC/Spike/Refactoring, Coding/Pair Programming/CI, Testing), Industrial XP (IXP 6 new practices)',
          'Ch 3: Other Agile Models: Adaptive Software Development (ASD), Scrum (Backlog, Sprints, 15-min Scrum meetings, Demos), DSDM (80% Pareto rule), Crystal, Feature Driven Development (FDD 5 processes), Lean Software Development (LSD 7 principles), Agile Modeling (AM), Agile Unified Process (AUP), Cockburn Agile Tool Set',
          'Ch 4: SE Knowledge (McConnell 3-year half-life), 8 Core Process Principles & 8 Core Practice Principles (SoC, Abstraction, Consistency, Modularity, Patterns)',
          'Ch 4: Framework Activity Principles: Communication (10), Planning (10), Modeling (Agile 10, Requirements 5, Design 9), Construction (Coding prep/prog/validation & Davis/Myers Testing principles), Deployment (5)'
        ],
        repetitiveQuestions: [
          {
            question: 'Explain Extreme Programming (XP) Values and its 4 Framework Activities (Planning, Design, Coding, Testing) with a neat diagram. Briefly note Industrial XP (IXP) practices.',
            marks: 10,
            bloomLevel: 'L2',
            frequency: 'Very High',
            rubricPreview: 'XP 5 values (Communication, Simplicity, Feedback, Courage, Respect): 2.5M | XP 4 activities diagram & explanation (User stories, Spike, Refactoring, Pair programming, CI): 5.5M | IXP 6 additions: 2M',
            examinerTrap: 'In XP Coding, unit tests are written BEFORE the production code for each user story.'
          },
          {
            question: 'Describe Scrum, Adaptive Software Development (ASD), and Feature Driven Development (FDD) agile process models with neat workflow diagrams.',
            marks: 10,
            bloomLevel: 'L2',
            frequency: 'Very High',
            rubricPreview: 'Scrum (Backlog, Sprints, 15-min daily Scrum 3 questions, Demos): 4M | ASD (Speculation, Collaboration, Learning): 3M | FDD 5 processes & feature template: 3M',
            examinerTrap: 'No changes are permitted inside an active time-boxed Sprint; daily Scrum answers strictly 3 standardized questions.'
          },
          {
            question: 'State and explain the 8 Core Principles that guide Software Engineering Practice and Alan Davis\'s 5 Software Testing Principles.',
            marks: 8,
            bloomLevel: 'L2',
            frequency: 'High',
            rubricPreview: '8 Core Practice Principles (Divide & Conquer, Abstraction, Consistency, Info Transfer, Modularity, Patterns, Perspectives, Maintainability): 5M | Davis 5 Testing Principles: 3M',
            examinerTrap: 'Mention Pareto principle (80% of errors traced to 20% of components) and Glen Myers\' definition of a successful test.'
          }
        ],
        keyDerivations: [
          'Agile vs Conventional Cost of Change Curve (Fig 3.1)',
          'FDD Feature Naming Template: <action> the <result> <by|for|of|to> a(n) <object>'
        ],
        passingPackagePriority: 'XP 5 Values & 4 Activities + Scrum workflow + 8 Core Practice Principles.',
        distinctionEdgeCases: 'Industrial XP (IXP) 6 new practices, DSDM 80% Pareto rule, AUP serial-in-large/iterative-in-small, and Davis vs Myers testing principles.'
      },
      {
        moduleNumber: 4,
        title: 'Software Project Management & Project Evaluation (Hughes, Cotterell & Mall Ch 1 & 2)',
        hours: 10,
        syllabusTopics: [
          'Ch 1: Importance of SPM (UK NAO, Standish Group), What is a Project (10 Characteristics, Fig 1.1 Routine vs Exploration), Software vs Other Projects (Fred Brooks: Invisibility, Complexity, Conformity, Flexibility)',
          'Ch 1: Contract vs Technical PM, SPM Activities (Feasibility study, Planning, Execution; ISO 12207 SDLC; Brightmouth College), Plans/Methods/Methodologies, Categorizing Projects',
          'Ch 1: Stakeholders (3 Categories, Boehm & Ross Theory W Win-Win), Setting Objectives (Steering committee, SMART mnemonic, Measures of effectiveness), Business Case, Project vs Business Objectives, Management Control Cycle (Fig 1.5), Traditional vs Modern PM',
          'Ch 2 (2.4–2.5): Evaluation of Individual Projects (Technical assessment, Cost-benefit analysis, Cash flow forecasting), Cost-Benefit Evaluation Techniques (Net Profit, Payback Period, ROI/ARR, Net Present Value NPV with discount tables, Internal Rate of Return IRR)',
          'Ch 2 (2.6–2.7): Risk Evaluation (Risk Matrix Table 2.5, Risk Premium on NPV, Expected Value BuyRight Table 2.6, Sensitivity Analysis, Decision Trees Fig 2.2) & Programme Management (Ferns definition, Business Cycle & Strategic programmes)'
        ],
        repetitiveQuestions: [
          {
            question: 'What makes Software Projects different from other projects according to Fred Brooks? Explain the 3 categories of stakeholders, Theory W, and SMART objectives.',
            marks: 10,
            bloomLevel: 'L2',
            frequency: 'Very High',
            rubricPreview: 'Brooks 4 characteristics (Invisibility, Complexity, Conformity, Flexibility): 4M | 3 Stakeholder categories & Theory W: 3M | SMART mnemonic with measures of effectiveness: 3M',
            examinerTrap: 'Do not confuse Project Objectives (time/budget/scope) with Business Objectives (long-term value).'
          },
          {
            question: 'Compare Net Profit, Payback Period, Return on Investment (ROI), Net Present Value (NPV), and IRR. Compute NPV at 10% discount rate for a project with Year 0 = -100,000, Yr1..3 = +10,000, Yr4 = +20,000, Yr5 = +100,000 (Hughes Table 2.3).',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Definitions & formulas (ROI, NPV = Val/(1+r)^t, IRR): 4M | Discount factor substitution for Yr 1–5: 4M | Final NPV = +618 & ranking interpretation: 2M',
            examinerTrap: 'Year 0 cash outflow has discount factor 1.0000; always apply 1/(1+r)^t starting from Year 1.'
          },
          {
            question: 'Explain Risk Evaluation techniques: Risk Ranking Matrix, Sensitivity Analysis, Expected Value calculation, and Decision Trees (Extend vs Replace). Define Programme Management.',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'High',
            rubricPreview: 'Risk matrix & sensitivity analysis (±5%): 3M | Expected value & Decision tree EMV formula: 3M | Programme management (Ferns definition & types): 2M',
            examinerTrap: 'In Decision Trees, work backward from outcome leaves to decision nodes by computing EMV = sum(P_i * Value_i).'
          }
        ],
        keyDerivations: [
          'ROI / ARR = (Average annual profit / Total investment) * 100',
          'Present Value = Value_t / (1 + r)^t; Net Present Value (NPV) = sum(PV_t)',
          'Expected Value = sum(Outcome_i * Probability_i)'
        ],
        passingPackagePriority: 'Brooks\' 4 Software Project characteristics + SMART objectives + NPV/ROI/Payback numerical table.',
        distinctionEdgeCases: 'IRR interpolation, Risk Premium NPV adjustment, BuyRight Expected Value Table 2.6, and Management Control Cycle (Fig 1.5).'
      },
      {
        moduleNumber: 5,
        title: 'Software Quality & Project Estimation (Hughes Ch 13 & Pressman Ch 26)',
        hours: 10,
        syllabusTopics: [
          'Hughes Ch 13: Place of Software Quality in Step Wise Planning (Steps 1, 2, 3 n-version development, 4, 8), Importance of Quality (Criticality, Intangibility, Accumulating errors)',
          'Hughes Ch 13: Defining Software Quality (External vs Internal, Direct vs Indirect, ISO/IEC 15939:2007, 6-part Quality Specification, Reliability MTBF/Availability & Maintainability measures)',
          'Hughes Ch 13: ISO 9126 (Quality in Use, 6 External Characteristics & sub-characteristics, 5-step weighted evaluation Tables 13.1–13.3), Product vs Process Metrics, Entry/Implementation/Exit Quality Management (Fig 13.2)',
          'Pressman Ch 26: Project Planning 6-step Task Set, Scope & Feasibility (Putnam & Myers 4 dimensions), Resources (Human, Reusable COTS/Full/Partial/New, SEE)',
          'Pressman Ch 26: Decomposition Estimation (Expected Value Eq 26.1, LOC & FP CAD Examples, Process-Based, Use-Case Eq 26.2, Reconciling Estimates)',
          'Pressman Ch 26: Empirical Estimation Models (Eq 26.3, COCOMO II Application Composition Object Points NOP/PROD, Early Design, Post-Architecture), Putnam Software Equation (Eq 26.4 & 26.5), OO Estimation (Lorenz & Kidd)'
        ],
        repetitiveQuestions: [
          {
            question: 'Explain the ISO 9126 Software Quality Model (Quality in Use and 6 External Quality Characteristics with sub-characteristics). Describe the 5-step weighted evaluation procedure and Entry/Implementation/Exit process quality controls.',
            marks: 10,
            bloomLevel: 'L2',
            frequency: 'Very High',
            rubricPreview: '6 ISO 9126 characteristics (Functionality, Reliability, Usability, Efficiency, Maintainability, Portability) & sub-characteristics: 5M | Quality in Use & 5-step selection: 3M | Entry/Impl/Exit controls: 2M',
            examinerTrap: 'Maintainability sub-characteristics in ISO 9126 are Analysability, Changeability, Stability, Testability, and Compliance.'
          },
          {
            question: 'Explain Problem-Based (LOC & FP) and Process-Based Decomposition Estimation using Pressman\'s three-point Expected Value sizing formula S = (s_opt + 4*s_m + s_pess)/6 with numerical calculation.',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Three-point Expected Value formula Eq 26.1: 2M | LOC-based & FP-based steps (CAD example): 4M | Process-based matrix & Reconciliation: 4M',
            examinerTrap: 'Always multiply the most-likely estimate (s_m) by 4 and divide the sum by 6.'
          },
          {
            question: 'Explain COCOMO II (Application Composition using Object Points/NOP/PROD, Early Design, Post-Architecture) and Putnam\'s Software Equation (Eq 26.4 & 26.5).',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'COCOMO II 3 stage models & Object Point NOP formula: 5M | Putnam Software Equation & t_min relation: 3M | OO Estimation (Lorenz & Kidd multipliers): 2M',
            examinerTrap: 'In Putnam\'s Software Equation E is proportional to 1/t^4—compressing delivery time increases effort nonlinearly to the 4th power.'
          }
        ],
        keyDerivations: [
          'Expected Size Sizing (Eq 26.1): S = (s_opt + 4*s_m + s_pess) / 6',
          'COCOMO II Object Points: NOP = object_points * [(100 - %reuse)/100], Effort = NOP / PROD',
          'Putnam Software Equation (Eq 26.4 & 26.5): E = [LOC * B^0.333 / P]^3 * (1 / t^4); t_min = 8.14 * (LOC / P)^0.43; E = 180 * B * t^3'
        ],
        passingPackagePriority: 'ISO 9126 6 Characteristics + Eq 26.1 Three-point Expected Value Sizing + COCOMO II Object Points.',
        distinctionEdgeCases: 'Hughes 6-part Quality Specification, N-version development in Step Wise Step 3, Putnam Eq 26.4 derivation insight, and Lorenz & Kidd UI multipliers (2.0 / 2.25 / 2.5 / 3.0).'
      }
    ],
    pyqs: [
      {
        id: 'bcs501-model-2024',
        session: 'VTU Model / SEE Reference Paper (Textbook Grounded)',
        scheme: '2022 Scheme',
        subjectCode: 'BCS501',
        maxMarks: 100,
        timeAllowed: '3 Hours',
        modulePairs: [
          {
            moduleNum: 1,
            choiceA: [
              {
                qNum: '1a',
                text: 'Illustrate Software Engineering as a Layered Technology (Pressman Fig 1.3) and compare Hardware Bathtub curve with Software Deterioration curve.',
                marks: 10,
                bloomLevel: 'L2',
                co: 'CO1',
                modelAnswer: 'Draw the 4 layers (Quality Focus, Process, Methods, Tools) with IEEE definition. Contrast hardware wear-out bathtub curve (Fig 1.1) with software ideal vs actual deterioration spikes caused by side effects of changes (Fig 1.2).',
                marksRubric: [
                  { step: 'Layered technology diagram & explanation', marks: 5 },
                  { step: 'Bathtub vs Software curve diagrams & comparison', marks: 5 }
                ],
                examinerTips: 'Software does not wear out physically; it deteriorates due to accumulated change side effects.'
              },
              {
                qNum: '1b',
                text: 'Explain Boehm\'s Spiral Process Model and Unified Process (UP) 5 phases with key work products.',
                marks: 10,
                bloomLevel: 'L2',
                co: 'CO1',
                modelAnswer: 'Sketch clockwise spiral across Communication, Planning (with Risk Analysis), Modeling, Construction, and Deployment. Detail UP Inception, Elaboration, Construction, Transition, and Production phases.',
                marksRubric: [
                  { step: 'Spiral model diagram & risk emphasis', marks: 5 },
                  { step: 'UP 5 phases & artifacts', marks: 5 }
                ],
                examinerTips: 'Always highlight explicit risk assessment and anchor point milestones in the Spiral model.'
              }
            ],
            choiceB: [
              {
                qNum: '2a',
                text: 'State David Hooker\'s 7 Principles of Software Engineering Practice and Polya\'s 4 problem-solving steps.',
                marks: 10,
                bloomLevel: 'L2',
                co: 'CO1',
                modelAnswer: 'List Hooker\'s 7 principles (Reason it exists, KISS, Maintain Vision, Others Consume, Open to Future, Plan Ahead for Reuse, Think!) alongside Polya\'s Understand, Plan, Carry Out, Examine steps.',
                marksRubric: [
                  { step: 'Hooker\'s 7 principles with brief explanations', marks: 6 },
                  { step: 'Polya\'s 4 steps mapped to SE', marks: 4 }
                ],
                examinerTips: 'Explain KISS clearly as simplicity, not quick-and-dirty coding.'
              },
              {
                qNum: '2b',
                text: 'Compare Waterfall, V-Model, and Incremental Process Models. Briefly explain PSP and TSP.',
                marks: 10,
                bloomLevel: 'L2',
                co: 'CO1',
                modelAnswer: 'Contrast linear Waterfall, QA-linked V-Model, and staggered Incremental delivery. Summarize Watts Humphrey\'s PSP (5 activities) and TSP (self-directed teams).',
                marksRubric: [
                  { step: 'Waterfall, V-Model & Incremental diagrams/comparison', marks: 6 },
                  { step: 'PSP & TSP objectives and activities', marks: 4 }
                ],
                examinerTips: 'State when each prescriptive model is appropriate.'
              }
            ]
          },
          {
            moduleNum: 2,
            choiceA: [
              {
                qNum: '3a',
                text: 'Explain the 7 Requirements Engineering tasks (Pressman Ch 5) and QFD requirement categories (Normal, Expected, Exciting).',
                marks: 10,
                bloomLevel: 'L2',
                co: 'CO2',
                modelAnswer: 'Detail Inception, Elicitation, Elaboration, Negotiation, Specification, Validation, and Management, followed by Quality Function Deployment\'s Normal, Expected, and Exciting requirements.',
                marksRubric: [
                  { step: '7 RE tasks explained cleanly', marks: 6 },
                  { step: 'QFD 3 categories with examples', marks: 4 }
                ],
                examinerTips: 'Mention Christel & Kang\'s 3 elicitation problems (scope, understanding, volatility).'
              },
              {
                qNum: '3b',
                text: 'Explain CRC Modeling, Coad & Yourdon\'s 6 class selection criteria, and Entity/Boundary/Controller classes.',
                marks: 10,
                bloomLevel: 'L3',
                co: 'CO2',
                modelAnswer: 'Show CRC index card layout (Responsibilities & Collaborators), list all 6 Coad & Yourdon criteria, and classify classes into Entity, Boundary, and Controller.',
                marksRubric: [
                  { step: 'Coad & Yourdon 6 characteristics', marks: 4 },
                  { step: 'CRC card template & E/B/C classification', marks: 6 }
                ],
                examinerTips: 'Include the 3 generic collaborations: is-part-of, has-knowledge-of, depends-upon.'
              }
            ],
            choiceB: [
              {
                qNum: '4a',
                text: 'Construct Level 0 and Level 1 DFDs for SafeHome security monitoring and explain CSPEC and Process Activation Table (PAT).',
                marks: 10,
                bloomLevel: 'L3',
                co: 'CO2',
                modelAnswer: 'Draw Level 0 context bubble with external entities, expand to Level 1 ensuring information flow continuity, and explain CSPEC State Diagram + PAT matrix.',
                marksRubric: [
                  { step: 'Level 0 & Level 1 DFD diagrams', marks: 6 },
                  { step: 'CSPEC & PAT explanation', marks: 4 }
                ],
                examinerTips: 'Verify identical external inputs/outputs between Level 0 and Level 1.'
              },
              {
                qNum: '4b',
                text: 'Differentiate between UML Activity, Swimlane, State, and Sequence Diagrams with SafeHome examples.',
                marks: 10,
                bloomLevel: 'L3',
                co: 'CO2',
                modelAnswer: 'Explain action flow + parallel fork/join in Activity/Swimlane diagrams (Ch 6), and event [guard] / action transitions vs object lifelines in State/Sequence diagrams (Ch 7).',
                marksRubric: [
                  { step: 'Activity & Swimlane diagrams', marks: 5 },
                  { step: 'State (Active vs Passive) & Sequence diagrams', marks: 5 }
                ],
                examinerTips: 'Include guard conditions and actions on UML state transitions.'
              }
            ]
          },
          {
            moduleNum: 3,
            choiceA: [
              {
                qNum: '5a',
                text: 'Explain Extreme Programming (XP) 5 values and 4 framework activities with neat diagram. Mention Industrial XP (IXP).',
                marks: 10,
                bloomLevel: 'L2',
                co: 'CO3',
                modelAnswer: 'Cover Communication, Simplicity, Feedback, Courage, Respect; Planning (User Stories, Velocity), Design (KIS, CRC, Spike, Refactoring), Coding (Unit test first, Pair programming, CI), Testing (Unit + Acceptance); and IXP 6 practices.',
                marksRubric: [
                  { step: 'XP 5 values & Fig 3.2 diagram', marks: 4 },
                  { step: '4 Activities & IXP additions', marks: 6 }
                ],
                examinerTips: 'Explicitly mention Spike solutions and Test-first coding.'
              },
              {
                qNum: '5b',
                text: 'Compare Scrum, Adaptive Software Development (ASD), and Feature Driven Development (FDD).',
                marks: 10,
                bloomLevel: 'L2',
                co: 'CO3',
                modelAnswer: 'Contrast Scrum (Backlog, Sprints, 15-min daily Scrum, Demos), ASD (Speculation, Collaboration, Learning), and FDD (5 processes & feature template).',
                marksRubric: [
                  { step: 'Scrum workflow & daily 3 questions', marks: 4 },
                  { step: 'ASD 3 phases & FDD 5 processes', marks: 6 }
                ],
                examinerTips: 'Quote FDD feature naming syntax: <action> the <result> <by|for|of|to> a(n) <object>.'
              }
            ],
            choiceB: [
              {
                qNum: '6a',
                text: 'Discuss the Agile Cost of Change Curve (Fig 3.1), 7 human factor traits, and DSDM / Lean Software Development.',
                marks: 10,
                bloomLevel: 'L2',
                co: 'CO3',
                modelAnswer: 'Sketch conventional exponential vs flattened agile cost of change curve; list 7 agile team traits (competence through self-organization); summarize DSDM 80% rule and Lean 7 principles.',
                marksRubric: [
                  { step: 'Cost of change graph & explanation', marks: 4 },
                  { step: '7 Human factors & DSDM/Lean', marks: 6 }
                ],
                examinerTips: 'Explain how incremental delivery and continuous unit testing flatten late-change costs.'
              },
              {
                qNum: '6b',
                text: 'Explain the 8 Core Practice Principles (Pressman Ch 4) and Alan Davis\'s 5 Software Testing Principles.',
                marks: 10,
                bloomLevel: 'L2',
                co: 'CO3',
                modelAnswer: 'Detail Divide & Conquer, Abstraction, Consistency, Info Transfer, Modularity, Patterns, Multiple Perspectives, Maintainability; then list Davis\'s 5 testing principles and Myers\' testing definition.',
                marksRubric: [
                  { step: '8 Core Practice Principles', marks: 6 },
                  { step: 'Davis 5 Testing Principles & Pareto rule', marks: 4 }
                ],
                examinerTips: 'Highlight the Pareto principle: 80% of errors trace to 20% of components.'
              }
            ]
          },
          {
            moduleNum: 4,
            choiceA: [
              {
                qNum: '7a',
                text: 'Explain Fred Brooks\' 4 characteristics making software projects unique. Discuss Stakeholder categories, Boehm & Ross Theory W, and SMART objectives.',
                marks: 10,
                bloomLevel: 'L2',
                co: 'CO4',
                modelAnswer: 'Detail Invisibility, Complexity, Conformity, Flexibility; 3 stakeholder groups (internal, same org external, outside org); Theory W win-win negotiation; Specific, Measurable, Achievable, Relevant, Time-constrained objectives.',
                marksRubric: [
                  { step: 'Brooks 4 characteristics', marks: 4 },
                  { step: 'Stakeholders & Theory W', marks: 3 },
                  { step: 'SMART objectives & measures', marks: 3 }
                ],
                examinerTips: 'Give concrete software examples for Conformity and Invisibility.'
              },
              {
                qNum: '7b',
                text: 'Calculate Net Profit, Payback Period, ROI, and NPV at 10% discount rate for Project 1 (Yr0=-100k, Yr1=10k, Yr2=10k, Yr3=10k, Yr4=20k, Yr5=100k; 10% factors: 0.9091, 0.8264, 0.7513, 0.6830, 0.6209).',
                marks: 10,
                bloomLevel: 'L3',
                co: 'CO4',
                modelAnswer: 'Net Profit = 150k - 100k = £50,000; Payback = 5 years; Avg annual profit = 10,000 => ROI = 10%; Present Values: -100,000 + 9,091 + 8,264 + 7,513 + 13,660 + 62,090 = +£618.',
                marksRubric: [
                  { step: 'Net Profit, Payback & ROI calculation', marks: 4 },
                  { step: 'Year-by-year discounted PV table', marks: 4 },
                  { step: 'Final NPV (+£618) & interpretation', marks: 2 }
                ],
                examinerTips: 'Never discount Year 0 investment; show each discounted year explicitly.'
              }
            ],
            choiceB: [
              {
                qNum: '8a',
                text: 'Explain Management Control Cycle (Hughes Fig 1.5), Project vs Business Objectives, and Traditional vs Modern PM practices.',
                marks: 10,
                bloomLevel: 'L2',
                co: 'CO4',
                modelAnswer: 'Diagram Control Cycle (Data collection -> processing -> decisions -> implementation -> modelling); distinguish on-time/budget vs business value; discuss incremental delivery and quality/change mgmt.',
                marksRubric: [
                  { step: 'Management Control Cycle diagram & steps', marks: 5 },
                  { step: 'Project vs Business Objectives & Modern PM', marks: 5 }
                ],
                examinerTips: 'Cite Microsoft Windows 95 or similar examples distinguishing project vs business success.'
              },
              {
                qNum: '8b',
                text: 'Explain Risk Evaluation techniques: Risk Ranking Matrix, Sensitivity Analysis, Expected Value, Decision Trees, and Programme Management (Ferns).',
                marks: 10,
                bloomLevel: 'L3',
                co: 'CO4',
                modelAnswer: 'Explain Importance x Likelihood matrix (Table 2.5), ±5% sensitivity variation, EMV = sum(P_i * Outcome_i), Decision Tree backward folding (Fig 2.2), and Ferns\' Programme Management definition.',
                marksRubric: [
                  { step: 'Risk Matrix, Sensitivity & Expected Value', marks: 5 },
                  { step: 'Decision Trees & Programme Management', marks: 5 }
                ],
                examinerTips: 'Distinguish Business Cycle Programmes from Strategic Programmes.'
              }
            ]
          },
          {
            moduleNum: 5,
            choiceA: [
              {
                qNum: '9a',
                text: 'Explain ISO 9126 Software Quality Model (6 external characteristics, sub-characteristics, Quality in Use) and 5-step weighted selection method.',
                marks: 10,
                bloomLevel: 'L2',
                co: 'CO5',
                modelAnswer: 'Detail Functionality, Reliability, Usability, Efficiency, Maintainability, Portability with sub-characteristics; Quality in Use (Effectiveness, Productivity, Safety, Satisfaction); and Tables 13.1–13.3 weighted evaluation.',
                marksRubric: [
                  { step: '6 Characteristics & sub-characteristics', marks: 5 },
                  { step: 'Quality in Use & 5-step weighted scoring', marks: 5 }
                ],
                examinerTips: 'Include Entry, Implementation, and Exit requirements for Process Quality Management (Fig 13.2).'
              },
              {
                qNum: '9b',
                text: 'Explain COCOMO II (Application Composition Object Points NOP/PROD, Early Design, Post-Architecture) and Putnam\'s Software Equation.',
                marks: 10,
                bloomLevel: 'L3',
                co: 'CO5',
                modelAnswer: 'Present COCOMO II 3 models, Object Point NOP = OP*(100-%reuse)/100, Effort = NOP/PROD; and Putnam Eq 26.4 & 26.5 showing E inversely proportional to t^4 and t_min = 8.14*(LOC/P)^0.43.',
                marksRubric: [
                  { step: 'COCOMO II hierarchy & Object Points steps', marks: 5 },
                  { step: 'Putnam Eq 26.4 & 26.5 + schedule compression insight', marks: 5 }
                ],
                examinerTips: 'Highlight why compressing schedule below nominal rapidly explodes effort (1/t^4).'
              }
            ],
            choiceB: [
              {
                qNum: '10a',
                text: 'Discuss the importance of Software Quality (Criticality, Intangibility, Accumulating errors), Step Wise quality integration, and 6-part Quality Specification.',
                marks: 10,
                bloomLevel: 'L2',
                co: 'CO5',
                modelAnswer: 'Explain 3 quality drivers (Hughes Sec 13.3), Step Wise Steps 1, 2, 3 (n-version dev), 4, 8, and 6-part Quality Spec (definition, scale, test, minimum acceptable, target range, now).',
                marksRubric: [
                  { step: 'Importance & Step Wise integration (Fig 13.1)', marks: 5 },
                  { step: '6-part Quality Spec & Reliability/Maintainability metrics', marks: 5 }
                ],
                examinerTips: 'Define Maintainability = Changeability + Analysability.'
              },
              {
                qNum: '10b',
                text: 'Explain Problem-Based (LOC & FP) and Process-Based Decomposition Estimation using Pressman\'s Expected Value Sizing S = (s_opt + 4*s_m + s_pess)/6 and Lorenz & Kidd OO multipliers.',
                marks: 10,
                bloomLevel: 'L3',
                co: 'CO5',
                modelAnswer: 'Show Eq 26.1, walk through CAD decomposition (LOC=54 PM, FP=58 PM, Process=46 PM, Use-Case=68 PM -> reconciled avg 56 PM), and list OO support-class multipliers (2.0, 2.25, 2.5, 3.0).',
                marksRubric: [
                  { step: 'Eq 26.1 & LOC/FP/Process CAD decomposition', marks: 7 },
                  { step: 'Lorenz & Kidd OO Estimation steps', marks: 3 }
                ],
                examinerTips: 'Remember the weight 4 on s_m and denominator 6 in Eq 26.1.'
              }
            ]
          }
        ]
      }
    ],
    drills: [
      {
        id: 'se1',
        subjectId: 'bcs501',
        moduleNum: 1,
        question: 'In Roger Pressman\'s Software Engineering Layered Technology (Fig 1.3), what forms the bedrock layer beneath Process, Methods, and Tools?',
        options: ['CASE Tools', 'A Quality Focus', 'Prototyping', 'Project Scheduling'],
        correctIndex: 1,
        explanation: 'In Pressman Ch 1 (Fig 1.3), "A Quality Focus" forms the bedrock organizational commitment supporting Process, Methods, and Tools.',
        vtuReference: 'BCS501 Module 1 - Pressman Ch 1 Sec 1.3',
        bloomLevel: 'L1'
      },
      {
        id: 'se2',
        subjectId: 'bcs501',
        moduleNum: 2,
        question: 'Under Quality Function Deployment (QFD) in Pressman Ch 5, which category consists of implicit requirements so fundamental that the customer does not explicitly state them, yet their absence causes extreme dissatisfaction?',
        options: ['Normal requirements', 'Expected requirements', 'Exciting requirements', 'Volatile requirements'],
        correctIndex: 1,
        explanation: 'QFD classifies requirements into Normal (explicitly stated), Expected (implicit, basic expectations whose absence causes severe dissatisfaction), and Exciting (features beyond expectations).',
        vtuReference: 'BCS501 Module 2 - Pressman Ch 5 Sec 5.3',
        bloomLevel: 'L2'
      },
      {
        id: 'se3',
        subjectId: 'bcs501',
        moduleNum: 3,
        question: 'In Extreme Programming (XP, Pressman Ch 3), what is the term for a quick operational prototype built strictly to explore a difficult technical or design problem?',
        options: ['User Story', 'Spike Solution', 'Information Radiator', 'Sprint Backlog'],
        correctIndex: 1,
        explanation: 'When an XP team encounters a difficult design problem, it recommends creating a Spike Solution—an operational prototype exploring only the problem area.',
        vtuReference: 'BCS501 Module 3 - Pressman Ch 3 Sec 3.4',
        bloomLevel: 'L1'
      },
      {
        id: 'se4',
        subjectId: 'bcs501',
        moduleNum: 4,
        question: 'In Hughes, Cotterell & Mall Ch 1, what are Fred Brooks\' four characteristics that make software projects uniquely difficult compared to other engineering projects?',
        options: ['Cost, Speed, Memory, Power', 'Invisibility, Complexity, Conformity, Flexibility', 'Scalability, Portability, Security, Usability', 'Planning, Organizing, Staffing, Controlling'],
        correctIndex: 1,
        explanation: 'Fred Brooks identified four traits separating software from physical projects: Invisibility, Complexity, Conformity (to arbitrary human/organizational rules), and Flexibility.',
        vtuReference: 'BCS501 Module 4 - Hughes Ch 1 Sec 1.4',
        bloomLevel: 'L1'
      },
      {
        id: 'se5',
        subjectId: 'bcs501',
        moduleNum: 5,
        question: 'Using Pressman Ch 26 Eq 26.1, if a software function has s_opt = 1,000 LOC, s_m = 2,000 LOC, and s_pess = 6,000 LOC, what is the Expected Size S?',
        options: ['3,000 LOC', '2,500 LOC', '2,000 LOC', '3,500 LOC'],
        correctIndex: 1,
        explanation: 'Expected Size S = (s_opt + 4*s_m + s_pess) / 6 = (1000 + 4*2000 + 6000) / 6 = 15,000 / 6 = 2,500 LOC.',
        vtuReference: 'BCS501 Module 5 - Pressman Ch 26 Eq 26.1',
        bloomLevel: 'L3'
      }
    ]
  },
  {
    id: 'bcs515a',
    code: 'BCS515A',
    name: 'Research Methodology & Intellectual Property Rights (RM & IPR)',
    scheme: '2022 Scheme',
    semester: 5,
    credits: 3,
    cieMarks: 50,
    seeMarks: 100,
    description: 'Mandatory 5th semester engineering course covering research objectives, research design, sampling & hypothesis testing (Type I & II errors), Indian Patent Act, Copyrights, Trademarks, and Trade Secrets.',
    textbooks: [
      'C. R. Kothari and Gaurav Garg, "Research Methodology: Methods and Techniques", 4th Edition, New Age International.',
      'Neeraj Pandey and Khushdeep Dharni, "Intellectual Property Rights", 1st Edition, PHI Learning.',
      'N. K. Acharya, "Textbook on Intellectual Property Rights", 7th Edition, Asia Law House.'
    ],
    passingThreshold: 35,
    modules: [
      {
        moduleNumber: 1,
        title: 'Introduction to Research Methodology',
        hours: 8,
        syllabusTopics: [
          'Research: Meaning, Objectives, Motivation in research, Utility of research',
          'Types of Research: Descriptive vs Analytical, Applied vs Fundamental, Quantitative vs Qualitative, Conceptual vs Empirical',
          'Research Approaches: Quantitative approach (Inferential, Experimental, Simulation) vs Qualitative approach',
          'Significance of Research, Research Methods vs Methodology',
          'Research Process: 7-step flow (Formulate problem, Literature review, Develop hypotheses, Research design, Data collection, Data analysis, Generalization & reporting)'
        ],
        repetitiveQuestions: [
          {
            question: 'Define Research. Differentiate between Applied vs Fundamental Research and Descriptive vs Analytical Research with examples.',
            marks: 8,
            bloomLevel: 'L2',
            frequency: 'Very High',
            rubricPreview: 'Definition of Research: 2M | Applied vs Fundamental comparison: 3M | Descriptive vs Analytical comparison: 3M',
            examinerTrap: 'Fundamental research seeks knowledge for its own sake (pure science); applied research targets practical problems.'
          },
          {
            question: 'Explain the step-by-step Research Process with a neat flowchart from problem formulation to report writing.',
            marks: 10,
            bloomLevel: 'L2',
            frequency: 'Very High',
            rubricPreview: 'Flowchart of research process: 3M | Detailed explanation of 7 stages: 7M',
            examinerTrap: 'Emphasize Literature Review as an ongoing activity throughout the process.'
          }
        ],
        keyDerivations: [
          'Research process iterative feedback loop flow diagram',
          'Criteria of Good Research: Systematic, Logical, Empirical, Replicable'
        ],
        passingPackagePriority: 'Types of research comparison + 7-step Research Process flowchart.',
        distinctionEdgeCases: 'Formulation of research problem in engineering and operational definition of variables.'
      },
      {
        moduleNumber: 2,
        title: 'Research Design & Sampling Techniques',
        hours: 8,
        syllabusTopics: [
          'Research Design: Meaning, Need, Features of a Good Design, Important concepts relating to research design (Variables, Extraneous variables, Control, Experimental and Control groups)',
          'Types of Research Design: Exploratory, Descriptive, Diagnostic, and Hypothesis-Testing (Experimental) designs',
          'Principles of Experimental Design: Principle of Replication, Principle of Randomization, Principle of Local Control',
          'Sampling Design: Census vs Sample survey, Steps in sampling design, Criteria for selecting a sampling procedure',
          'Probability Sampling (Simple Random, Stratified, Systematic, Cluster) vs Non-Probability Sampling (Convenience, Purposive, Quota, Snowball)'
        ],
        repetitiveQuestions: [
          {
            question: 'Explain the three basic principles of Experimental Research Design: Replication, Randomization, and Local Control with diagrams.',
            marks: 8,
            bloomLevel: 'L2',
            frequency: 'Very High',
            rubricPreview: 'Principle of Replication: 2.5M | Principle of Randomization: 2.5M | Principle of Local Control: 3M',
            examinerTrap: 'Replication increases precision; randomization removes bias; local control reduces experimental error.'
          },
          {
            question: 'Compare Probability Sampling and Non-Probability Sampling techniques. Explain Stratified Random Sampling and Cluster Sampling with examples.',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Probability vs Non-probability table: 3M | Stratified random sampling (heterogeneous between, homogeneous within): 3.5M | Cluster sampling (homogeneous between, heterogeneous within): 3.5M',
            examinerTrap: 'In stratified sampling, strata are homogeneous within; in cluster sampling, clusters are mini-populations (heterogeneous within).'
          }
        ],
        keyDerivations: [
          'Sample size determination formula for mean: n = (Z * sigma / E)^2',
          'Sample size determination for proportion: n = (Z^2 * p * q) / E^2'
        ],
        passingPackagePriority: '3 Principles of Experimental Design + Probability vs Non-Probability sampling methods.',
        distinctionEdgeCases: 'Latin Square Design and Factorial Design mathematical models in engineering experimentation.'
      },
      {
        moduleNumber: 3,
        title: 'Data Collection, Hypothesis Testing & Report Writing',
        hours: 8,
        syllabusTopics: [
          'Data Collection: Collection of Primary Data (Observation, Interview, Questionnaires, Schedules) vs Secondary Data',
          'Hypothesis Testing: Definition of Hypothesis, Null Hypothesis (H0) vs Alternative Hypothesis (Ha), Directional vs Non-directional hypotheses',
          'Level of Significance (alpha), Degrees of freedom, Critical region',
          'Errors in Hypothesis Testing: Type I Error (rejecting true H0, alpha) vs Type II Error (accepting false H0, beta), Power of a test (1 - beta)',
          'Parametric vs Non-Parametric tests: Z-test, t-test, Chi-square test, ANOVA basics',
          'Interpretation and Report Writing: Meaning of interpretation, Techniques of interpretation, Layout of Research Report (Preliminary pages, Main text, End matter)'
        ],
        repetitiveQuestions: [
          {
            question: 'Explain Hypothesis Testing. Differentiate between Type I Error and Type II Error with a decision matrix. What is Level of Significance?',
            marks: 8,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'H0 and Ha definitions: 2M | Type I and Type II error 2x2 decision table: 4M | Level of significance (alpha): 2M',
            examinerTrap: 'Type I Error is false positive (convicting an innocent person); Type II Error is false negative (acquitting a guilty person).'
          },
          {
            question: 'Explain the Layout and Structure of a Research Report. Describe the contents of Preliminary pages, Main text, and End matter.',
            marks: 8,
            bloomLevel: 'L2',
            frequency: 'Very High',
            rubricPreview: 'Preliminary pages (Title, Certificate, Abstract, Contents): 2.5M | Main text (Introduction, Literature review, Methodology, Results, Discussion, Conclusion): 4M | End matter (References/Bibliography, Appendices): 1.5M',
            examinerTrap: 'Bibliography contains all consulted literature; References contains only cited works.'
          }
        ],
        keyDerivations: [
          'Hypothesis testing 2x2 error matrix (True State vs Decision)',
          'Power of statistical test: Power = 1 - beta = P(Reject H0 | H0 is false)'
        ],
        passingPackagePriority: 'Type I vs Type II errors matrix + Layout of a technical research report.',
        distinctionEdgeCases: 'Chi-Square test of independence calculation (O - E)^2 / E and contingency tables.'
      },
      {
        moduleNumber: 4,
        title: 'Intellectual Property Rights (IPR) & Patents',
        hours: 8,
        syllabusTopics: [
          'Intellectual Property Rights: Concept, Genesis, Scope, Importance of IPR for engineers',
          'Types of IPR: Patents, Copyrights, Trademarks, Industrial Designs, Trade Secrets, Geographical Indications (GI)',
          'Patents: Definition, Criteria for Patentability (Novelty, Inventive Step / Non-obviousness, Industrial Applicability)',
          'Non-Patentable Subject Matter under Indian Patent Act 1970 (Section 3: Mathematical methods, Business methods, Computer programs per se, Algorithms)',
          'Patent Filing Procedure in India: Provisional vs Complete specification, Prior art search, Patent examination, Publication, Opposition, Grant of patent',
          'Rights of a Patentee, Patent Infringement (Direct, Indirect, Doctrine of Equivalents)'
        ],
        repetitiveQuestions: [
          {
            question: 'What is a Patent? Explain the three essential criteria for patentability of an invention. List any 4 non-patentable inventions under Section 3 of Indian Patent Act 1970.',
            marks: 10,
            bloomLevel: 'L2',
            frequency: 'Very High',
            rubricPreview: 'Patent definition: 2M | Three criteria (Novelty, Inventive step, Industrial application): 4M | Section 3 exclusions (Algorithms, Software per se, Frivolous inventions): 4M',
            examinerTrap: 'Under Indian Patent Act Section 3(k), a mathematical or business method or a computer programme per se or algorithms are NOT patentable.'
          },
          {
            question: 'Explain the step-by-step procedure for filing and obtaining a patent in India. Differentiate between Provisional Specification and Complete Specification.',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Flowchart of patent grant procedure: 4M | Provisional vs Complete specification (12 months rule): 3M | Examination and opposition stages: 3M',
            examinerTrap: 'Complete specification must be filed within 12 months from the date of filing provisional specification.'
          }
        ],
        keyDerivations: [
          'Patent prosecution timeline in India (Filing -> Publication -> Request for Exam -> Grant)',
          'Doctrine of Equivalents vs Literal Infringement comparison'
        ],
        passingPackagePriority: 'Three Criteria for Patentability + Section 3 Non-patentable inventions + Patent filing flowchart.',
        distinctionEdgeCases: 'Patent Cooperation Treaty (PCT) international filing and Patent Prosecution Highway (PPH).'
      },
      {
        moduleNumber: 5,
        title: 'Copyrights, Trademarks & Trade Secrets',
        hours: 8,
        syllabusTopics: [
          'Copyrights: Definition, Subject matter (Literary, Dramatic, Musical, Artistic, Cinematograph films, Sound recordings, Computer software)',
          'Rights of Copyright Owner: Economic rights vs Moral rights, Term of copyright (Lifetime of author + 60 years)',
          'Fair Use Doctrine under Copyright Act 1957, Infringement of copyright',
          'Trademarks: Definition, Functions, Types (Product mark, Service mark, Collective mark, Certification mark), Grounds for refusal of trademark registration (Absolute vs Relative grounds)',
          'Trademark Infringement vs Passing Off action',
          'Industrial Designs: Definition, Criteria for registration (Novelty, Originality)',
          'Trade Secrets: Concept, Elements of trade secrets (Commercial value, Reasonable efforts to maintain secrecy), Comparison of Patent vs Trade Secret'
        ],
        repetitiveQuestions: [
          {
            question: 'Explain Copyright protection for computer software and databases. What constitutes Fair Use under the Copyright Act? Differentiate between Copyright and Patent.',
            marks: 10,
            bloomLevel: 'L3',
            frequency: 'Very High',
            rubricPreview: 'Copyright in software (source code, object code as literary work): 3M | Fair Use doctrine conditions: 3M | Copyright vs Patent comparative table: 4M',
            examinerTrap: 'Copyright protects the EXPRESSION of an idea, whereas a Patent protects the underlying IDEA / INVENTION itself.'
          },
          {
            question: 'What is a Trademark? What are its functions? Differentiate between Trademark Infringement and Passing Off with examples.',
            marks: 8,
            bloomLevel: 'L2',
            frequency: 'Very High',
            rubricPreview: 'Trademark definition & functions: 3M | Infringement (registered marks, statutory remedy): 2.5M | Passing off (unregistered marks, common law tort): 2.5M',
            examinerTrap: 'Passing off applies to unregistered trademarks to prevent misrepresentation of goods.'
          },
          {
            question: 'What is a Trade Secret? What are the three essential criteria for information to qualify as a Trade Secret? Compare Trade Secrets with Patents.',
            marks: 8,
            bloomLevel: 'L2',
            frequency: 'Very High',
            rubricPreview: 'Trade secret definition: 2M | Three criteria (Secret, Commercial value, Reasonable secrecy measures): 3M | Trade secret vs Patent comparison (Duration, Disclosure): 3M',
            examinerTrap: 'Trade secrets can last indefinitely (e.g. Coca-Cola formula) as long as secrecy is kept, whereas patents expire after 20 years.'
          }
        ],
        keyDerivations: [
          'IP Protection Matrix: Patent vs Copyright vs Trademark vs Trade Secret',
          'Term of protection comparison: Patent (20 yrs) vs Copyright (Life + 60 yrs) vs Trademark (10 yrs renewable) vs Trade Secret (Unlimited)'
        ],
        passingPackagePriority: 'Copyright vs Patent comparison + Trademark Infringement vs Passing Off + Criteria for Trade Secrets.',
        distinctionEdgeCases: 'Reverse engineering legality in trade secrets vs patent protection.'
      }
    ],
    pyqs: [],
    drills: [
      {
        id: 'rm1',
        subjectId: 'bcs515a',
        moduleNum: 1,
        question: 'Which type of research aims at finding solutions to an immediate, specific practical problem facing society or an industry?',
        options: ['Fundamental / Pure Research', 'Applied Research', 'Conceptual Research', 'Historical Research'],
        correctIndex: 1,
        explanation: 'Applied research aims at finding a solution for an immediate practical problem facing an organization or society, whereas fundamental research seeks to expand general knowledge.',
        vtuReference: 'BCS515A Module 1 - Types of Research',
        bloomLevel: 'L1'
      },
      {
        id: 'rm2',
        subjectId: 'bcs515a',
        moduleNum: 2,
        question: 'Which of the following is a Probability Sampling method where every member of the population has an equal chance of selection?',
        options: ['Convenience Sampling', 'Quota Sampling', 'Simple Random Sampling', 'Snowball Sampling'],
        correctIndex: 2,
        explanation: 'Simple Random Sampling gives each element in the population an equal and independent chance of being selected in the sample.',
        vtuReference: 'BCS515A Module 2 - Probability Sampling',
        bloomLevel: 'L1'
      },
      {
        id: 'rm3',
        subjectId: 'bcs515a',
        moduleNum: 3,
        question: 'In hypothesis testing, what is a "Type I Error"?',
        options: ['Accepting the null hypothesis when it is false', 'Rejecting the null hypothesis when it is true (False Positive)', 'Failing to collect adequate sample data', 'Choosing wrong level of significance'],
        correctIndex: 1,
        explanation: 'Type I error occurs when the researcher rejects the null hypothesis (H0) when it is actually true. The probability of Type I error is denoted by alpha.',
        vtuReference: 'BCS515A Module 3 - Hypothesis Testing Errors',
        bloomLevel: 'L2'
      },
      {
        id: 'rm4',
        subjectId: 'bcs515a',
        moduleNum: 4,
        question: 'Under Section 3(k) of the Indian Patent Act 1970, which of the following is strictly non-patentable?',
        options: ['Novel pharmaceutical formulation', 'Mechanical machinery component', 'A mathematical method, business method, or computer programme per se or algorithm', 'Electrical power transmission device'],
        correctIndex: 2,
        explanation: 'Section 3(k) explicitly excludes mathematical methods, business methods, algorithms, and computer programs per se from patentability in India.',
        vtuReference: 'BCS515A Module 4 - Indian Patent Act Section 3(k)',
        bloomLevel: 'L1'
      },
      {
        id: 'rm5',
        subjectId: 'bcs515a',
        moduleNum: 5,
        question: 'What is the standard term of protection for a registered Patent in India from the date of filing?',
        options: ['10 Years', '15 Years', '20 Years', '60 Years'],
        correctIndex: 2,
        explanation: 'In India and across WTO TRIPS compliant nations, the term of every patent granted is 20 years from the date of filing of the application.',
        vtuReference: 'BCS515A Module 5 - Patent Term of Protection',
        bloomLevel: 'L1'
      }
    ]
  }
];

export const VTU_EXAM_BLUEPRINT = {
  totalMarks: 100,
  durationHours: 3,
  modulesCount: 5,
  questionsPerModule: 2,
  requiredAnswers: 5, // choose 1 from each module
  marksPerQuestion: 20,
  passingMarksSEE: 35,
  distinctionMarksSEE: 85,
  moduleChoices: [
    { module: 1, questions: ['Q1', 'Q2'], instruction: 'Answer either Q1 OR Q2 (20 Marks)' },
    { module: 2, questions: ['Q3', 'Q4'], instruction: 'Answer either Q3 OR Q4 (20 Marks)' },
    { module: 3, questions: ['Q5', 'Q6'], instruction: 'Answer either Q5 OR Q6 (20 Marks)' },
    { module: 4, questions: ['Q7', 'Q8'], instruction: 'Answer either Q7 OR Q8 (20 Marks)' },
    { module: 5, questions: ['Q9', 'Q10'], instruction: 'Answer either Q9 OR Q10 (20 Marks)' }
  ],
  passingRoadmapStrategy: [
    {
      step: 'Step 1: Pick 3 Core 5th Sem Modules to Master',
      detail: 'Choose 3 high-yield modules in your 5th Sem subject (e.g. Modules 1, 3, and 4 in BCS502 Computer Networks, or Modules 1, 2, and 4 in BCS503 DBMS). Scoring 14-16 marks out of 20 in 3 chosen modules delivers 42-48 marks, comfortably clearing the 35-mark SEE cutoff without backlog risk.'
    },
    {
      step: 'Step 2: Memorize Invariant 8-10 Mark Derivations & Diagrams',
      detail: 'VTU SEE 5th sem papers repeat 65-75% of core derivations and textbook models every cycle (e.g., TCP Congestion Control, Precedence Graph serializability, Pumping Lemma proofs, NPV/ROI evaluation, ISO 9126 & Putnam Software Equation, Subnetting CIDR). Memorize the top 2 repetitive questions in your 3 selected modules.'
    },
    {
      step: 'Step 3: Master the 5th Sem Choice Rule (Q1 vs Q2)',
      detail: 'Inspect the question paper during the first 5 minutes. Never mix sub-questions from Q1 and Q2. Answer all parts (a, b, c) of the chosen question for full 20 marks.'
    },
    {
      step: 'Step 4: Step Marks Formatting Discipline',
      detail: 'Evaluators look for: (1) Formal definition, (2) Labeled state/timing diagram or schema, (3) Mathematical formula substitution, (4) Complexity and final boxed result. Partial credit is guaranteed even if final calculation contains a minor slip.'
    }
  ],
  distinctionRoadmapStrategy: [
    {
      step: 'Target All 5 Modules with Deep Edge-Case Coverage',
      detail: 'To attain an "S" grade (80-89) or "O" grade (90-100) in 5th Semester, prepare both choice options (Q1 & Q2, Q3 & Q4, etc.) across all 5 modules so you can pick the numerical/question with zero subjective ambiguity.'
    },
    {
      step: 'Perfect Marking Rubrics & Visual Diagrams',
      detail: 'Include labeled diagrams, asymptotic complexity derivations, state space trees, and boundary condition explanations. Leave no room for evaluator deductions.'
    },
    {
      step: 'Pre-SEE Speed Simulation',
      detail: 'Practice writing 20-mark answers within 32 minutes per module, leaving 20 minutes for revision, question numbering verification, and underlining key results.'
    }
  ]
};
