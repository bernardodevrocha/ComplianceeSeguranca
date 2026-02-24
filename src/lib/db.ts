import { Sequelize, DataTypes } from "sequelize";

const DATABASE_URL =
  process.env.DATABASE_URL ??
  "postgres://postgresUser123:postgresPass123@localhost:5432/compliance";

const globalForDb = global as unknown as {
  sequelize?: Sequelize;
  hasSynced?: boolean;
};

export const sequelize =
  globalForDb.sequelize ??
  new Sequelize(DATABASE_URL, {
    dialect: "postgres",
    logging: process.env.NODE_ENV === "development" ? false : false,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.sequelize = sequelize;
}

export const Organization = sequelize.define(
  "Organization",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    domain: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true,
    },
  },
  {
    tableName: "organizations",
    timestamps: true,
  },
);

export const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    passwordHash: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM("OWNER", "ADMIN", "MEMBER"),
      allowNull: false,
      defaultValue: "MEMBER",
    },
    organizationId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  {
    tableName: "users",
    timestamps: true,
  },
);

export const Session = sequelize.define(
  "Session",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    token: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    tableName: "sessions",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: false,
  },
);

export const Integration = sequelize.define(
  "Integration",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    organizationId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    provider: {
      type: DataTypes.ENUM("GOOGLE_WORKSPACE", "AWS", "GITHUB"),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("PENDING", "ACTIVE", "ERROR", "DISABLED"),
      allowNull: false,
      defaultValue: "PENDING",
    },
    config: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {},
    },
    lastCheckedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: "integrations",
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["organizationId", "provider"],
      },
    ],
  },
);

export const ComplianceCheckTemplate = sequelize.define(
  "ComplianceCheckTemplate",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    key: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    provider: {
      type: DataTypes.ENUM("GOOGLE_WORKSPACE", "AWS", "GITHUB"),
      allowNull: false,
    },
    severity: {
      type: DataTypes.ENUM("LOW", "MEDIUM", "HIGH", "CRITICAL"),
      allowNull: false,
    },
    enabled: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: "compliance_check_templates",
    timestamps: true,
  },
);

export const ComplianceCheckResult = sequelize.define(
  "ComplianceCheckResult",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    templateId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    integrationId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("PASS", "FAIL", "WARNING", "UNKNOWN"),
      allowNull: false,
    },
    details: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {},
    },
    observedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "compliance_check_results",
    timestamps: false,
  },
);

Organization.hasMany(User, { foreignKey: "organizationId" });
User.belongsTo(Organization, { foreignKey: "organizationId" });

User.hasMany(Session, { foreignKey: "userId" });
Session.belongsTo(User, { foreignKey: "userId" });

Organization.hasMany(Integration, { foreignKey: "organizationId" });
Integration.belongsTo(Organization, { foreignKey: "organizationId" });

Integration.hasMany(ComplianceCheckResult, { foreignKey: "integrationId" });
ComplianceCheckResult.belongsTo(Integration, { foreignKey: "integrationId" });

ComplianceCheckTemplate.hasMany(ComplianceCheckResult, {
  foreignKey: "templateId",
});
ComplianceCheckResult.belongsTo(ComplianceCheckTemplate, {
  foreignKey: "templateId",
});

let hasSynced = globalForDb.hasSynced ?? false;

export async function ensureDb() {
  if (!hasSynced) {
    await sequelize.sync();
    hasSynced = true;
    if (process.env.NODE_ENV !== "production") {
      globalForDb.hasSynced = true;
    }
  }
}
