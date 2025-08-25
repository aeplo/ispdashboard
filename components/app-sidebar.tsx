import { 
  AlertTriangleIcon,
  ArrowBigDownDashIcon,
  BrickWallIcon,
  ChartCandlestick,
  ChartGanttIcon,
  ChartNetwork,
  CheckCircle,
  CreditCard,
  Home,
  HousePlugIcon,
  Inbox,
  LogsIcon,
  LucideNetwork,
  LucidePaperclip,
  MailIcon,
  Network,
  PaperclipIcon,
  Router,
  Search,
  SearchCheck,
  ServerCogIcon,
  ServerIcon,
  Settings,
  TicketIcon,
  User
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

// Application items
const appItems = [
  { title: "DASHBOARD", url: "#", icon: Home },
  { title: "CLIENTS", url: "#", icon: User },
  { title: "BILLS", url: "#", icon: SearchCheck },
  { title: "PAYMENTS", url: "#", icon: CreditCard },
  { title: "INVOICES", url: "#", icon: MailIcon },
  { title: "PLANS", url: "#", icon: PaperclipIcon },
  { title: "INFRA", url: "#", icon: ServerIcon },
  { title: "STATUS", url: "#", icon: CheckCircle },
]

// Management items
const mgmtItems = [
  { title: "ROUTERS", url: "#", icon: Router },
  { title: "NETWORK", url: "#", icon: Network },
  { title: "SERVERS", url: "#", icon: ServerCogIcon },
  { title: "BANDWIDTH", url: "#", icon: ArrowBigDownDashIcon },
  { title: "IPS", url: "#", icon: ChartNetwork },
  { title: "SUBNETS", url: "#", icon: ChartCandlestick },
]

// Business & Operations items
const bnoItems = [
  { title: "SUPPORT", url: "#", icon: TicketIcon },
  { title: "ANALYTICS", url: "#", icon: ChartGanttIcon },
  { title: "INVENTORY", url: "#", icon: HousePlugIcon },
  { title: "CONTRACTS", url: "#", icon: LucidePaperclip },
]

// Infrastructure & Monitoring items
const inmItems = [
  { title: "ALERTS", url: "#", icon: AlertTriangleIcon },
  { title: "NMS", url: "#", icon: LucideNetwork },
  { title: "EVENTS", url: "#", icon: LogsIcon },
  { title: "FIREWALL", url: "#", icon: BrickWallIcon },
]

// ISP Tools items
const ispItems = [
  { title: "AUTH / RADIUS", url: "#", icon: LucideNetwork },
  { title: "PROVISIONING", url: "#", icon: ServerCogIcon },
  { title: "PEERING", url: "#", icon: ChartNetwork },
  { title: "QOS", url: "#", icon: ChartCandlestick },
  { title: "DNS / DHCP", url: "#", icon: Settings },
]

// Administration items
const adminItems = [
  { title: "NOTIFICATIONS", url: "#", icon: MailIcon },
  { title: "REPORTS", url: "#", icon: ChartGanttIcon },
  { title: "USAGE", url: "#", icon: Search },
  { title: "ADMINS", url: "#", icon: User },
  { title: "AUDIT LOGS", url: "#", icon: LogsIcon },
]

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarContent>
        
        {/* Application */}
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {appItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon className="mr-2 h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Management */}
        <SidebarGroup>
          <SidebarGroupLabel>Management</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mgmtItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon className="mr-2 h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Business & Operations */}
        <SidebarGroup>
          <SidebarGroupLabel>Business & Operations</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {bnoItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon className="mr-2 h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Infrastructure & Monitoring */}
        <SidebarGroup>
          <SidebarGroupLabel>Infrastructure & Monitoring</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {inmItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon className="mr-2 h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* ISP Tools */}
        <SidebarGroup>
          <SidebarGroupLabel>ISP Tools</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {ispItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon className="mr-2 h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Administration */}
        <SidebarGroup>
          <SidebarGroupLabel>Administration</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {adminItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon className="mr-2 h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

      </SidebarContent>
    </Sidebar>
  )
}
