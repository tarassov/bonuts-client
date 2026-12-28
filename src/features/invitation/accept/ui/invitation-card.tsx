import type { FC } from "react";
import { memo, useMemo } from "react";

import { formatStringDate } from "@/shared/lib/date";

import { InvitationPreviewItem } from "@/entities/invitation";

import { useBntTranslate } from "@/hooks/use-bnt-translate";
import { useInvitation } from "@/logic/hooks/invitation/use-invitation";
import { texts_a, texts_i } from "@/services/localization/texts";
import type { TInvitation } from "@/types/model/inivtation";

interface IInvitationCardProps {
	invitation: TInvitation;
}

const InvitationCardComponent: FC<IInvitationCardProps> = ({ invitation }) => {
	const { t } = useBntTranslate();
	const { accept } = useInvitation(invitation);
	const logoUrl = invitation.logo?.thumb?.url || invitation.logo?.url;
	const metaLines = useMemo(() => {
		const items = [invitation.name];

		if (invitation.sentByName) {
			items.push(`${t(texts_i.invited_by, { capitalize: true })}: ${invitation.sentByName}`);
		}

		return items.filter(Boolean);
	}, [invitation.name, invitation.sentByName, t]);

	return (
		<InvitationPreviewItem
			actionLabel={t(texts_a.accept, { capitalize: true })}
			dateLabel={formatStringDate(invitation.sentAt, false, false)}
			logoAlt={invitation.caption}
			logoContent={logoUrl ? <img src={logoUrl} alt={invitation.caption} /> : invitation.caption.slice(0, 2).toUpperCase()}
			metaLines={metaLines}
			onAction={accept}
			title={invitation.caption}
		/>
	);
};

export const InvitationCard = memo(InvitationCardComponent);
