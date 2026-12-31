package app.minimallifesim;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

public class Aviso extends BroadcastReceiver {
    static final int QUANTOS = 8;
    private static final String CANAL = "noticias";

    private static PendingIntent hora(Context c, int n, Intent i) {
        return PendingIntent.getBroadcast(c, n, i == null ? new Intent(c, Aviso.class) : i, PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0));
    }

    static void marcar(Context c, int n, long quando, String universo, String titulo, String texto) {
        Intent i = new Intent(c, Aviso.class).putExtra("n", n).putExtra("universo", universo).putExtra("titulo", titulo).putExtra("texto", texto);
        AlarmManager a = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (Build.VERSION.SDK_INT >= 23) a.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, quando, hora(c, n, i)); else a.set(AlarmManager.RTC_WAKEUP, quando, hora(c, n, i));
    }

    static void esquecer(Context c) {
        AlarmManager a = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        for (int n = 0; n < QUANTOS; n++) a.cancel(hora(c, n, null));
        ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).cancelAll();
    }

    @SuppressWarnings("deprecation")
    @Override public void onReceive(Context c, Intent i) {
        NotificationManager g = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26) g.createNotificationChannel(new NotificationChannel(CANAL, "Notícias dos universos", NotificationManager.IMPORTANCE_DEFAULT));
        int n = i.getIntExtra("n", 0);
        Intent abre = new Intent(c, MainActivity.class).setAction("universo." + n).putExtra("universo", i.getStringExtra("universo")).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent toque = PendingIntent.getActivity(c, n, abre, PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0));
        Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(c, CANAL) : new Notification.Builder(c);
        String texto = i.getStringExtra("texto");
        g.notify(n, b.setSmallIcon(R.drawable.aviso).setColor(0xFF8B6CAE).setContentTitle(i.getStringExtra("titulo")).setContentText(texto).setStyle(new Notification.BigTextStyle().bigText(texto)).setContentIntent(toque).setAutoCancel(true).build());
    }
}
