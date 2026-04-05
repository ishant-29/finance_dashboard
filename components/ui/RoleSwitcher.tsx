'use client';
import { motion } from 'framer-motion';
import { Role } from '@/types';
import { useRoleStore } from '@/store/useRoleStore';
import { can } from '@/lib/permissions';

const roles: Role[] = ['viewer', 'editor', 'admin'];

export function RoleSwitcher() {
  const { role, setRole } = useRoleStore();

  return (
    <div className="flex items-center gap-1 p-1 rounded-xl bg-white/5 backdrop-blur-md border border-white/10">
      <motion.div
        className="absolute bg-white/20 rounded-lg"
        layout
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        style={{
          width: `calc(${100 / roles.length}% - 4px)`,
          transform: `translateX(${roles.indexOf(role) * 100}%)`,
        }}
      />
      {roles.map((r) => (
        <button
          key={r}
          onClick={() => setRole(r)}
          className="relative z-10 px-4 py-1.5 text-sm font-medium capitalize text-white/70 transition-colors hover:text-white"
        >
          {r}
        </button>
      ))}
    </div>
  );
}
