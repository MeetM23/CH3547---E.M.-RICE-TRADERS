"use client";

import { forwardRef, type ForwardRefExoticComponent, type RefAttributes } from "react";
import type { IconHandle, IconProps } from "pulsoicon-react";
import { ArrowRight as BaseArrowRight } from "pulsoicon-react/icons/arrow-right";
import { ArrowUpRight as BaseArrowUpRight } from "pulsoicon-react/icons/arrow-up-right";
import { BadgeCheck as BaseBadgeCheck } from "pulsoicon-react/icons/badge-check";
import { BrandWhatsapp as BaseBrandWhatsapp } from "pulsoicon-react/icons/brand-whatsapp";
import { CalendarSync as BaseCalendarSync } from "pulsoicon-react/icons/calendar-sync";
import { Check as BaseCheck } from "pulsoicon-react/icons/check";
import { ChefHat as BaseChefHat } from "pulsoicon-react/icons/chef-hat";
import { ChevronDown as BaseChevronDown } from "pulsoicon-react/icons/chevron-down";
import { CircleAlert as BaseCircleAlert } from "pulsoicon-react/icons/circle-alert";
import { Clock as BaseClock } from "pulsoicon-react/icons/clock";
import { CookingPot as BaseCookingPot } from "pulsoicon-react/icons/cooking-pot";
import { Copy as BaseCopy } from "pulsoicon-react/icons/copy";
import { Gift as BaseGift } from "pulsoicon-react/icons/gift";
import { House as BaseHouse } from "pulsoicon-react/icons/house";
import { IndianRupee as BaseIndianRupee } from "pulsoicon-react/icons/indian-rupee";
import { Layers as BaseLayers } from "pulsoicon-react/icons/layers";
import { LayoutGrid as BaseLayoutGrid } from "pulsoicon-react/icons/layout-grid";
import { Leaf as BaseLeaf } from "pulsoicon-react/icons/leaf";
import { Mail as BaseMail } from "pulsoicon-react/icons/mail";
import { Menu as BaseMenu } from "pulsoicon-react/icons/menu";
import { Package as BasePackage } from "pulsoicon-react/icons/package";
import { PackageOpen as BasePackageOpen } from "pulsoicon-react/icons/package-open";
import { Phone as BasePhone } from "pulsoicon-react/icons/phone";
import { Plus as BasePlus } from "pulsoicon-react/icons/plus";
import { Scale as BaseScale } from "pulsoicon-react/icons/scale";
import { ScanSearch as BaseScanSearch } from "pulsoicon-react/icons/scan-search";
import { Send as BaseSend } from "pulsoicon-react/icons/send";
import { Sparkles as BaseSparkles } from "pulsoicon-react/icons/sparkles";
import { Sprout as BaseSprout } from "pulsoicon-react/icons/sprout";
import { Store as BaseStore } from "pulsoicon-react/icons/store";
import { Sun as BaseSun } from "pulsoicon-react/icons/sun";
import { Truck as BaseTruck } from "pulsoicon-react/icons/truck";
import { Warehouse as BaseWarehouse } from "pulsoicon-react/icons/warehouse";
import { X as BaseX } from "pulsoicon-react/icons/x";

export type { IconHandle, IconProps };

type PulsoComponent = ForwardRefExoticComponent<IconProps & RefAttributes<IconHandle>>;

function withStroke(Icon: PulsoComponent) {
  const Wrapped = forwardRef<IconHandle, IconProps>(function WrappedIcon(props, ref) {
    return <Icon strokeWidth={1.6} {...props} ref={ref} />;
  });
  return Wrapped;
}

export const ArrowRight = withStroke(BaseArrowRight);
export const ArrowUpRight = withStroke(BaseArrowUpRight);
export const BadgeCheck = withStroke(BaseBadgeCheck);
export const CalendarSync = withStroke(BaseCalendarSync);
export const Check = withStroke(BaseCheck);
export const ChefHat = withStroke(BaseChefHat);
export const ChevronDown = withStroke(BaseChevronDown);
export const CircleAlert = withStroke(BaseCircleAlert);
export const Clock = withStroke(BaseClock);
export const Close = withStroke(BaseX);
export const CookingPot = withStroke(BaseCookingPot);
export const Copy = withStroke(BaseCopy);
export const Gift = withStroke(BaseGift);
export const House = withStroke(BaseHouse);
export const IndianRupee = withStroke(BaseIndianRupee);
export const Layers = withStroke(BaseLayers);
export const LayoutGrid = withStroke(BaseLayoutGrid);
export const Leaf = withStroke(BaseLeaf);
export const Mail = withStroke(BaseMail);
export const Menu = withStroke(BaseMenu);
export const Package = withStroke(BasePackage);
export const PackageOpen = withStroke(BasePackageOpen);
export const Phone = withStroke(BasePhone);
export const Plus = withStroke(BasePlus);
export const Scale = withStroke(BaseScale);
export const ScanSearch = withStroke(BaseScanSearch);
export const Send = withStroke(BaseSend);
export const Sparkles = withStroke(BaseSparkles);
export const Sprout = withStroke(BaseSprout);
export const Store = withStroke(BaseStore);
export const Sun = withStroke(BaseSun);
export const Truck = withStroke(BaseTruck);
export const Warehouse = withStroke(BaseWarehouse);
export const WhatsApp = withStroke(BaseBrandWhatsapp);
