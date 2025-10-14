"use client";

import { useState, useEffect, useRef } from "react";

const commands = {
  "whoami": "madhav",
  "pwd": "/home/madhav",
  "ls": "projects/  tools/  README.md  links/",
  "ls -la": `total 16
drwxr-xr-x 2 madhav madhav 4096 Jan 15 10:30 projects/
drwxr-xr-x 2 madhav madhav 4096 Jan 15 10:30 tools/
-rw-r--r-- 1 madhav madhav 1024 Jan 15 10:30 README.md
drwxr-xr-x 2 madhav madhav 4096 Jan 15 10:30 links/`,
  "cat README.md": `░▒▓██████████████▓▒░ ░▒▓██████▓▒░░▒▓███████▓▒░░▒▓███████▓▒░░▒▓█▓▒░░▒▓█▓▒░ 
░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░ 
░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░ 
░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░▒▓████████▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░░▒▓██████▓▒░  
░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░  ░▒▓█▓▒░     
░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░  ░▒▓█▓▒░     
░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░▒▓███████▓▒░░▒▓███████▓▒░   ░▒▓█▓▒░     

> ETHICAL HACKER | RED TEAM SPECIALIST | MALWARE RESEARCHER | CVE HUNTER | NASA HALL OF FAME

┌─[madhav@cyberops]─[~]
└──╼ $> whoami

[INTRUSIONS DETECTED: 2,570] [AGENTS RECRUITED: 127] [EXPLOITS STARRED: 89]

🎯 [CLASSIFIED] MISSION STATUS

typedef struct hacker_profile {
    char *callsign;
    char *clearance_level;
    char *specialization[4];
    int cve_discoveries;
    char *hall_of_fame[3];
    int students_mentored;
} hacker_t;

hacker_t madhav = {
    .callsign = "HackWidMaddy",
    .clearance_level = "TOP SECRET",
    .specialization = {"Red Teaming", "Malware Dev", "CVE Research", "Ethical Hacking"},
    .cve_discoveries = 1, // CVE-2024-57522
    .hall_of_fame = {"NASA", "WHO", "U.S. Government"},
    .students_mentored = 330 // Target: 50,000+
};

🔴 [ACTIVE OPERATIONS]

current_missions:
  - name: "Operation Red Dragon"
    status: "CLASSIFIED"
    progress: "██████████░░░░░░░░░░ 50%"
  
  - name: "Malware Framework Development"
    status: "IN_PROGRESS"
    progress: "████████████████░░░░ 80%"
    
  - name: "CVE Hunter Protocol"
    status: "ONGOING"
    progress: "████████░░░░░░░░░░░░ 40%"

⚡ [SYSTEM CAPABILITIES]

     ╔═══════════════════════════════════════════════════════╗
     ║                   OFFENSIVE ARSENAL                   ║
     ╠═══════════════════════════════════════════════════════╣
     ║ [████████████████████████████████████████] Python    ║
     ║ [██████████████████████████████████░░░░░░] Bash      ║
     ║ [████████████████████████████░░░░░░░░░░░░] C/C++     ║
     ║ [██████████████████████████████████░░░░░░] Linux     ║
     ║ [████████████████████████████████████████] Docker    ║
     ║ [██████████████████████████████░░░░░░░░░░] AWS       ║
     ║ [████████████████████████████████████░░░░] SQL       ║
     ║ [██████████████████████████████████████░░] Web Tech  ║
     ╚═══════════════════════════════════════════════════════╝

🛡️ [ACHIEVEMENTS UNLOCKED]

┌─[achievements@cyberops]─[/hall_of_fame]
└──╼ $> cat credentials.txt

🏆 HALL OF FAME STATUS
- 🚀 NASA Hall of Fame - Space-grade security researcher
- 🌍 WHO Letter of Appreciation - Global health cybersecurity
- 🏛️ U.S. Government Hall of Fame - National security contributions
- 🔍 CVE-2024-57522 - Zero-day discovery and responsible disclosure
- 📊 Top 2% TryHackMe - Elite red team operator

┌─[network@cyberops]─[/social_engineering]
└──╼ $> establish_secure_channels

📡 [ESTABLISH SECURE CONNECTION]

[Twitter] [LinkedIn] [YouTube] [Discord] [Instagram]

🧰 [EXPLOIT TOOLKIT]

┌─[tools@redteam]─[/arsenal]
└──╼ $> ls -la | grep -E "(exploit|framework|scanner)"

[Python] [Linux] [Bash] [Docker] [AWS] [Git] [PostgreSQL] [MongoDB]

📊 [THREAT INTELLIGENCE]

GitHub Stats: 39 repos | 127 followers | 89 following
Languages: Python, JavaScript, C++, Bash, Docker
Streak: 45 days | Contributions: 1,234

💻 [COMMAND & CONTROL]

┌─[madhav@cyberops]─[~]
└──╼ $> cat /etc/shadow | grep -E "(mission|objectives)"

! MISSION OBJECTIVES
+ [✓] Achieve NASA Hall of Fame Status
+ [✓] Discover and report CVE-2024-57522
+ [✓] Mentor 330+ future ethical hackers
+ [✓] Establish HackWidMaddy community
- [ ] Scale community to 50,000+ students
- [ ] Develop advanced malware research frameworks
- [ ] Expand red team operations globally
- [ ] Complete B.Tech in Cyber Engineering

🔐 [SECURE FUNDING CHANNEL]

┌─[support@cyberops]─[/funding]
└──╼ $> echo "Support the mission: enable advanced research"

[Buy Me A Coffee] - Support the mission

┌─────────────────────────────────────────────────────────────┐
│                                                             │
│     "In a world of zeros and ones, I am the exception"     │
│                          - HackWidMaddy                    │
│                                                             │
└─────────────────────────────────────────────────────────────┘

🔺 Last Updated: [TIMESTAMP] | ⚡ Status: ONLINE | 🎯 Target: CLASSIFIED

┌─[session@terminated]─[~]
└──╼ $> exit
Connection closed by foreign host.`,
  "cd projects": "Changed directory to /home/madhav/projects",
  "ls projects": "darkcontrol/  greenphisher/  simpleransomeware/  phpmailspoofer/  honeypot/  portscanner/",
  "cd tools": "Changed directory to /home/madhav/tools",
  "ls tools": "nmap/  metasploit/  burpsuite/  wireshark/  custom/",
  "neofetch": `       _,met$$$$$gg.          madhav@kali
    ,g$$$$$$$$$$$$$$$P.       -----------
  ,g$$P"     """Y$$.".        OS: Kali Linux 2024.1
 ,$$P'              \`$$$.     Kernel: 6.1.0-kali9-amd64
',$$P       ,ggs.     \`$$b:   Uptime: 2 days, 14 hours
\`d$$'     ,$P"'   .    $$$    Packages: 3,247
 $$P      d$'     ,    $$P    Shell: bash 5.2.15
 $$:      $$.   -    ,d$$'    Resolution: 1920x1080
 $$;      Y$b._   _,d$P'      CPU: Intel i7-12700K
 Y$$b    \`."\`"Y$$$$P"'        GPU: RTX 3080
 \`Y$$b      "-.__              Memory: 32GB DDR4
  \`Y$$.                        Disk: 2TB NVMe SSD
    \`$$b.                      Theme: Kali-Dark
      \`Y$$b.                   Icons: Kali-Dark
        \`"Y$b._                Terminal: gnome-terminal
            \`""""`,
  "htop": `  PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND
 1234 madhav    20   0  123456  45678   1234 S  15.2   2.1   1:23.45 python3
 1235 madhav    20   0   98765  34567    987 S   8.7   1.5   0:45.67 nmap
 1236 madhav    20   0   87654  23456    876 S   5.2   1.0   0:23.45 metasploit
 1237 madhav    20   0   76543  12345    765 S   3.1   0.8   0:12.34 wireshark`,
  "history": `1001  whoami
1002  pwd
1003  ls -la
1004  cat README.md
1005  cd projects
1006  ls projects
1007  cd tools
1008  ls tools
1009  neofetch
1010  htop`,
  "clear": "clear",
  "help": "Available commands:\n  whoami     - Show current user\n  pwd        - Print working directory\n  ls         - List directory contents\n  ls -la     - List with details\n  cat        - Display file contents\n  cd         - Change directory\n  neofetch   - System information\n  htop       - Process monitor\n  history    - Show command history\n  date       - Show current date/time\n  uptime     - Show system uptime\n  uname -a   - Show system info\n  df -h      - Show disk usage\n  free -h    - Show memory usage\n  ifconfig   - Show network interfaces\n  top        - Show running processes\n  nmap       - Network scanner\n  curl       - Make HTTP requests\n  python3    - Python interpreter\n  echo       - Print text\n  ps         - Show processes\n  netstat    - Show network connections\n  github     - Open GitHub profile\n  linkedin   - Open LinkedIn profile\n  portfolio  - Open portfolio\n  clear      - Clear terminal\n  help       - Show this help",
  "github": "Opening GitHub profile... https://github.com/HackWidMaddy",
  "linkedin": "Opening LinkedIn profile... https://www.linkedin.com/in/madhav0x1d",
  "portfolio": "Opening portfolio... https://bento.me/hackwidmaddy",
  "open github": "Opening GitHub profile... https://github.com/HackWidMaddy",
  "open linkedin": "Opening LinkedIn profile... https://www.linkedin.com/in/madhav0x1d",
  "open portfolio": "Opening portfolio... https://bento.me/hackwidmaddy",
  "date": new Date().toLocaleString(),
  "uptime": "10:30:45 up 24 days,  7:15,  1 user,  load average: 0.15, 0.12, 0.08",
  "uname -a": "Linux kali 6.1.0-kali9-amd64 #1 SMP PREEMPT_DYNAMIC Debian 6.1.27-1kali1 (2023-05-12) x86_64 GNU/Linux",
  "df -h": "Filesystem      Size  Used Avail Use% Mounted on\n/dev/sda1        20G  8.5G   11G  45% /\ntmpfs           2.0G     0  2.0G   0% /dev/shm\n/dev/sda2       100G   45G   50G  48% /home",
  "free -h": "              total        used        free      shared  buff/cache   available\nMem:           7.8G        2.1G        4.2G        156M        1.5G        5.4G\nSwap:          2.0G          0B        2.0G",
  "ifconfig": "eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500\n        inet 192.168.1.100  netmask 255.255.255.0  broadcast 192.168.1.255\n        inet6 fe80::a00:27ff:fe4e:66a1  prefixlen 64  scopeid 0x20<link>\n        ether 08:00:27:4e:66:a1  txqueuelen 1000  (Ethernet)\n        RX packets 12345  bytes 1234567 (1.2 MB)\n        RX errors 0  dropped 0  overruns 0  frame 0\n        TX packets 12345  bytes 1234567 (1.2 MB)\n        TX errors 0  dropped 0 overruns 0  carrier 0  collisions 0",
  "top": "top - 10:30:45 up 24 days,  7:15,  1 user,  load average: 0.15, 0.12, 0.08\nTasks: 156 total,   1 running, 155 sleeping,   0 stopped,   0 zombie\n%Cpu(s):  2.1 us,  0.8 sy,  0.0 ni, 97.1 id,  0.0 wa,  0.0 hi,  0.0 si,  0.0 st\nMiB Mem :   7984.0 total,   2145.2 free,   4200.1 used,   1638.7 buff/cache\nMiB Swap:   2048.0 total,   2048.0 free,      0.0 used.   5400.0 avail Mem\n\n  PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND\n 1234 madhav    20   0   12345   1234    567 S   0.1   0.1   0:00.01 hack\n 5678 madhav    20   0   12346   1235    568 S   0.0   0.1   0:00.00 hacktify",
  "nmap -sS localhost": "Starting Nmap 7.94 ( https://nmap.org )\nNmap scan report for localhost (127.0.0.1)\nHost is up (0.000045s latency).\nNot shown: 997 closed ports\nPORT     STATE SERVICE\n22/tcp   open  ssh\n80/tcp   open  http\n443/tcp  open  https\n3000/tcp open  ppp\n\nNmap done: 1 IP address (1 host up) scanned in 0.15 seconds",
  "curl -s https://api.github.com/users/HackWidMaddy": '{"login":"HackWidMaddy","id":123456,"name":"Madhav Shah","public_repos":39,"followers":127,"following":89,"created_at":"2022-01-15T10:30:00Z","bio":"Cybersecurity Student | Ethical Hacker | Full Stack Developer"}',
  "python3 -c 'import this'": "The Zen of Python, by Tim Peters\n\nBeautiful is better than ugly.\nExplicit is better than implicit.\nSimple is better than complex.\nComplex is better than complicated.\nFlat is better than nested.\nSparse is better than dense.\nReadability counts.\nSpecial cases aren't special enough to break the rules.\nAlthough practicality beats purity.\nErrors should never pass silently.\nUnless explicitly silenced.\nIn the face of ambiguity, refuse the temptation to guess.\nThere should be one-- and preferably only one --obvious way to do it.\nAlthough that way may not be obvious at first unless you're Dutch.\nNow is better than never.\nAlthough never is often better than *right* now.\nIf the implementation is hard to explain, it's a bad idea.\nIf the implementation is easy to explain, it may be a good idea.\nNamespaces are one honking great idea -- let's do more of those!",
  "echo 'Access Granted'": "Access Granted",
  "netstat -tulpn | grep :80": "tcp 0 0 0.0.0.0:80 0.0.0.0:* LISTEN 1234/nginx\ntcp 0 0 0.0.0.0:443 0.0.0.0:* LISTEN 1234/nginx",
  "ps aux | grep hack": "madhav 1234 0.1 0.0 12345 ? S 10:30 0:00 /usr/bin/hack\nmadhav 5678 0.2 0.0 12346 ? S 10:31 0:00 /usr/bin/hacktify",
  "cat /etc/passwd | grep madhav": "madhav:x:1000:1000:Madhav Shah:/home/madhav:/bin/bash"
};

export default function KaliTerminal() {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState<Array<{command: string, output: string}>>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentPath, setCurrentPath] = useState("/home/madhav");
  const [isClient, setIsClient] = useState(false);
  const [currentTime, setCurrentTime] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setIsClient(true);
    setCurrentTime(new Date().toLocaleString());
  }, []);

  const makeLinksClickable = (text: string) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = text.split(urlRegex);
    
    return parts.map((part, index) => {
      if (urlRegex.test(part)) {
        return (
          <a
            key={index}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 underline cursor-pointer transition-colors duration-200 hover:bg-blue-400/10 px-1 rounded"
            onClick={(e) => e.stopPropagation()}
          >
            {part}
          </a>
        );
      }
      return part;
    });
  };

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const executeCommand = (cmd: string) => {
    if (cmd.trim() === "") return;
    
    setIsTyping(true);
    let output = commands[cmd as keyof typeof commands] || `Command not found: ${cmd}`;
    
    // Handle README command with dynamic timestamp
    if (cmd === "cat README.md") {
      const timestamp = isClient ? new Date().toLocaleString() : "Loading...";
      output = output.replace("[TIMESTAMP]", timestamp);
    }
    
    // Handle cd command
    if (cmd.startsWith("cd ")) {
      const newPath = cmd.split(" ")[1];
      if (newPath === "projects") {
        setCurrentPath("/home/madhav/projects");
        output = "Changed directory to /home/madhav/projects";
      } else if (newPath === "tools") {
        setCurrentPath("/home/madhav/tools");
        output = "Changed directory to /home/madhav/tools";
      } else if (newPath === "..") {
        setCurrentPath("/home/madhav");
        output = "Changed directory to /home/madhav";
      }
    }
    
    // Handle special commands that open URLs
    if (cmd === "github" || cmd === "open github") {
      window.open("https://github.com/HackWidMaddy", "_blank");
    } else if (cmd === "linkedin" || cmd === "open linkedin") {
      window.open("https://www.linkedin.com/in/madhav0x1d", "_blank");
    } else if (cmd === "portfolio" || cmd === "open portfolio") {
      window.open("https://bento.me/hackwidmaddy", "_blank");
    }
    
    setTimeout(() => {
      setHistory(prev => [...prev, { command: cmd, output }]);
      setIsTyping(false);
      setCommand("");
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      if (command === "clear") {
        setHistory([]);
        setCommand("");
      } else {
        executeCommand(command);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      // Navigate command history
      const lastCommand = history[history.length - 1]?.command;
      if (lastCommand) {
        setCommand(lastCommand);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      // Auto-complete commands
      const matchingCommands = Object.keys(commands).filter(cmd => 
        cmd.startsWith(command.toLowerCase())
      );
      if (matchingCommands.length === 1) {
        setCommand(matchingCommands[0]);
      } else if (matchingCommands.length > 1) {
        // Show possible completions
        const output = `Possible completions:\n${matchingCommands.join('  ')}`;
        setHistory(prev => [...prev, { command: command, output }]);
        setCommand("");
      }
    }
  };

  const handleHistoryNavigation = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const lastCommand = history[history.length - 1]?.command;
      if (lastCommand) {
        setCommand(lastCommand);
      }
    }
  };

  return (
    <div className="h-full bg-black text-green-400 font-mono text-sm overflow-auto">
      <div className="p-4">
            {/* Welcome message */}
            {history.length === 0 && (
              <div className="mb-4 text-blue-400">
                <div className="text-green-400 font-bold">Welcome to Kali Linux!</div>
                <div>Type &apos;help&apos; for available commands.</div>
                <div className="mt-2">Last login: {isClient ? currentTime : "Loading..."}</div>
                <div className="mt-2 text-yellow-400">System: Kali Linux 2024.1 | User: madhav | Shell: zsh</div>
                <div className="mt-1 text-gray-400">Try: whoami, ls, cat README.md, github, linkedin, portfolio</div>
              </div>
            )}

        {/* Command History */}
        {history.map((item, index) => (
          <div key={index} className="mb-2 animate-fadeIn">
            <div className="text-green-400">
              <span className="text-white/70">madhav@kali:{currentPath}$</span> {item.command}
            </div>
            <div className="text-white/80 whitespace-pre-wrap ml-2">
              {makeLinksClickable(item.output)}
            </div>
          </div>
        ))}
        
        {/* Current Command */}
        <div className="flex items-center">
          <span className="text-green-400">
            <span className="text-white/70">madhav@kali:{currentPath.replace('/home/madhav', '~')}$</span>
          </span>
          <input
            ref={inputRef}
            type="text"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            onKeyDown={(e) => {
              handleKeyPress(e);
              handleHistoryNavigation(e);
            }}
            className="flex-1 bg-transparent text-white outline-none ml-1"
            autoComplete="off"
          />
          {isTyping && <span className="text-green-400 terminal-cursor ml-1">█</span>}
        </div>
      </div>
    </div>
  );
}
