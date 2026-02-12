import { motion } from "framer-motion";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { User, Bell, Brain, Palette, Save } from "lucide-react";

const Settings = () => {
  return (
    <DashboardLayout title="Settings">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Profile */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="glass p-6">
          <h3 className="text-base font-semibold font-display mb-4 flex items-center gap-2">
            <User className="h-4 w-4 text-primary" /> Profile
          </h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-xl font-bold text-primary">JD</div>
              <Button variant="outline" size="sm">Change Avatar</Button>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input defaultValue="John Doe" />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input defaultValue="john@example.com" type="email" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Institution</Label>
              <Input defaultValue="MIT Department of Physics" />
            </div>
          </div>
        </motion.div>

        {/* AI Preferences */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass p-6">
          <h3 className="text-base font-semibold font-display mb-4 flex items-center gap-2">
            <Brain className="h-4 w-4 text-accent" /> AI Preferences
          </h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Default AI Model</Label>
              <Select defaultValue="advanced">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="fast">Fast Generation</SelectItem>
                  <SelectItem value="balanced">Balanced</SelectItem>
                  <SelectItem value="advanced">Advanced Quality</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Default Language</Label>
              <Select defaultValue="en">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="es">Spanish</SelectItem>
                  <SelectItem value="fr">French</SelectItem>
                  <SelectItem value="de">German</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Auto-generate questions</Label>
                <p className="text-xs text-muted-foreground mt-0.5">Automatically embed interactive questions</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Adaptive difficulty</Label>
                <p className="text-xs text-muted-foreground mt-0.5">Adjust question difficulty based on performance</p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass p-6">
          <h3 className="text-base font-semibold font-display mb-4 flex items-center gap-2">
            <Bell className="h-4 w-4 text-primary" /> Notifications
          </h3>
          <div className="space-y-4">
            {[
              { label: "Lesson completion alerts", desc: "Get notified when AI finishes processing", checked: true },
              { label: "Weekly analytics report", desc: "Receive a summary of student performance", checked: true },
              { label: "Product updates", desc: "New features and improvements", checked: false },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <div>
                  <Label>{item.label}</Label>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                </div>
                <Switch defaultChecked={item.checked} />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Theme */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass p-6">
          <h3 className="text-base font-semibold font-display mb-4 flex items-center gap-2">
            <Palette className="h-4 w-4 text-accent" /> Appearance
          </h3>
          <div className="space-y-2">
            <Label>Theme</Label>
            <Select defaultValue="dark">
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        <Button className="btn-glow w-full h-11 gap-2">
          <Save className="h-4 w-4" /> Save Changes
        </Button>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
